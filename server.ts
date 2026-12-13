import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Modality, Type } from "@google/genai";
import type { LiveServerMessage } from "@google/genai";
import { WebSocketServer } from "ws";
import { commsBroker } from "./server/commsBroker";
import type { WebhookEventRecord } from "./types/comms";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));

const hasApiKey = (): boolean => Boolean(process.env.GEMINI_API_KEY?.trim());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Live API (BidiGenerateContent) requires v1beta (SDK 3.0+ defaults to v1).
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const ALLOWED_TEXT_MODELS = new Set([
  "gemini-4-hydrogen",
  "gemini-3.1-flash-lite",
  "gemini-4-neon",
  "gemini-4-carbon",
  "gemini-4-argon",
]);

const GEMINI_4_MODELS = new Set([
  "gemini-4-hydrogen",
  "gemini-4-neon",
  "gemini-4-carbon",
  "gemini-4-argon",
]);

const resolveTextModel = (requested?: string): string => {
  if (!requested) return "gemini-4-hydrogen";
  if (ALLOWED_TEXT_MODELS.has(requested)) return requested;
  if (requested.includes("pro")) return "gemini-4-neon";
  return "gemini-4-hydrogen";
};

const formatGeminiError = (error: any): { status: number; message: string } => {
  const rawMsg =
    typeof error?.message === "string"
      ? error.message
      : String(error || "Unknown Gemini API error");
  const upper = rawMsg.toUpperCase();
  const code = typeof error?.status === "number" ? error.status : undefined;

  if (
    upper.includes("API_KEY_INVALID") ||
    upper.includes("API KEY NOT VALID") ||
    upper.includes("API_KEY_MISSING")
  ) {
    return {
      status: 400,
      message:
        "API key not valid or not set. Please check or select a valid GEMINI_API_KEY in the Settings > Secrets panel.",
    };
  }
  if (code === 403 || upper.includes("PERMISSION_DENIED")) {
    return {
      status: 403,
      message:
        "Permission denied by the Gemini API. Please check your GEMINI_API_KEY in the Settings > Secrets panel.",
    };
  }
  if (code === 429 || upper.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message:
        "Gemini API quota exceeded (429). If you are using a paid-only model, please select a billing-enabled API key in the Settings > Secrets panel.",
    };
  }
  if (code === 404 || upper.includes("NOT_FOUND")) {
    return {
      status: 404,
      message: `Requested Gemini model or endpoint was not found: ${rawMsg}`,
    };
  }

  return {
    status: code && code >= 400 && code < 600 ? code : 500,
    message: rawMsg || "Failed to generate content.",
  };
};

// API Routes
app.post("/api/gemini/generate", async (req, res) => {
  if (!hasApiKey()) {
    return res.status(400).json({
      error:
        "Gemini API key is not configured. Please add a valid GEMINI_API_KEY in the Settings > Secrets panel.",
    });
  }

  try {
    const { prompt, files, modelConfig } = req.body || {};
    const safeFiles = Array.isArray(files) ? files : [];
    const parts: any[] = safeFiles
      .filter((file: any) => file?.base64 && file?.type)
      .map((file: any) => ({
        inlineData: {
          data: file.base64,
          mimeType: file.type,
        },
      }));

    if (typeof prompt === "string" && prompt.trim()) {
      parts.push({ text: prompt });
    }

    if (parts.length === 0) {
      return res.status(400).json({ error: "Please provide a prompt or file." });
    }

    const model = resolveTextModel(modelConfig?.model);
    const config: Record<string, any> = {};

    if (
      typeof modelConfig?.systemInstruction === "string" &&
      modelConfig.systemInstruction.trim()
    ) {
      config.systemInstruction = modelConfig.systemInstruction.trim();
    }

    if (!GEMINI_4_MODELS.has(model)) {
      if (typeof modelConfig?.temperature === "number") {
        config.temperature = modelConfig.temperature;
      }
      if (typeof modelConfig?.topP === "number") {
        config.topP = modelConfig.topP;
      }
      if (typeof modelConfig?.topK === "number") {
        config.topK = modelConfig.topK;
      }
    }

    const requestedTools = Array.isArray(modelConfig?.tools)
      ? modelConfig.tools
      : [];
    if (requestedTools.includes("googleSearch")) {
      config.tools = [{ googleSearch: {} }];
    } else if (requestedTools.includes("googleMaps")) {
      config.tools = [{ googleMaps: {} }];
    }

    const response = await ai.models.generateContent({
      model,
      contents: [{ role: "user", parts }],
      config: Object.keys(config).length > 0 ? config : undefined,
    });

    const groundingChunks =
      response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources = groundingChunks
      .map((chunk: any) => {
        if (chunk?.web?.uri) {
          return {
            uri: chunk.web.uri,
            title: chunk.web.title || chunk.web.uri,
          };
        }
        if (chunk?.maps?.uri) {
          return {
            uri: chunk.maps.uri,
            title: chunk.maps.title || chunk.maps.uri,
          };
        }
        return null;
      })
      .filter(Boolean);

    return res.json({ text: response.text || "", sources });
  } catch (error: any) {
    console.error("Server Gemini Error:", error);
    const formatted = formatGeminiError(error);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/gemini/image", async (req, res) => {
  if (!hasApiKey()) {
    return res.status(400).json({
      error:
        "Gemini API key is not configured. Please add a valid GEMINI_API_KEY in the Settings > Secrets panel.",
    });
  }

  try {
    const { prompt, quality = "1K", aspectRatio = "1:1" } = req.body || {};
    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({ error: "Image prompt is required." });
    }

    const useHighQuality = quality === "2K" || quality === "4K";
    const model = useHighQuality
      ? "gemini-nano-banana-2.1"
      : "gemini-3.1-flash-lite-image";

    const imageConfig: Record<string, string> = {
      aspectRatio: aspectRatio || "1:1",
    };
    if (useHighQuality) {
      imageConfig.imageSize = quality;
    }

    const response = await ai.models.generateContent({
      model,
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig },
    });

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData?.data) {
        return res.json({
          data: part.inlineData.data,
          mimeType: part.inlineData.mimeType || "image/png",
        });
      }
    }

    return res.status(502).json({ error: "No image data was returned by the model." });
  } catch (error: any) {
    console.error("Server Image Error:", error);
    const formatted = formatGeminiError(error);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/gemini/dream", async (req, res) => {
  if (!hasApiKey()) {
    return res.status(400).json({
      error:
        "Gemini API key is not configured. Please add a valid GEMINI_API_KEY in the Settings > Secrets panel.",
    });
  }

  try {
    const { description } = req.body || {};
    if (!description || typeof description !== "string" || !description.trim()) {
      return res.status(400).json({ error: "Dream description is required." });
    }

    const prompt = `Interpret the following dream with psychological depth: "${description}". 
Provide a detailed analysis including the overall mood, a summary, key symbols and their meanings, and a final psychological insight.`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mood: { type: Type.STRING },
            summary: { type: Type.STRING },
            symbols: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  symbol: { type: Type.STRING },
                  meaning: { type: Type.STRING },
                },
                required: ["symbol", "meaning"],
              },
            },
            psychologicalInsight: { type: Type.STRING },
          },
          required: ["mood", "summary", "symbols", "psychologicalInsight"],
        },
      },
    });

    const jsonStr = (response.text ?? "{}").trim();
    return res.json(JSON.parse(jsonStr));
  } catch (error: any) {
    console.error("Server Dream Error:", error);
    const formatted = formatGeminiError(error);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post("/api/gemini/video/generate", async (req, res) => {
  if (!hasApiKey()) {
    return res.status(400).json({
      error:
        "Gemini API key is not configured. Please add a valid GEMINI_API_KEY in the Settings > Secrets panel.",
    });
  }

  req.setTimeout(300000);
  res.setTimeout(300000);

  try {
    const { prompt, aspectRatio = "16:9" } = req.body || {};
    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({ error: "Video prompt is required." });
    }

    const interaction = await ai.interactions.create(
      {
        model: "gemini-omni-1.2-flash",
        input: prompt,
        background: false,
        store: false,
        stream: false,
        response_format: {
          type: "video",
          aspect_ratio: aspectRatio === "9:16" ? "9:16" : "16:9",
          duration: "10s",
          resolution: "720p",
        },
      },
      { timeout: 300000 }
    );

    const videoPart = interaction.output_video;
    if (videoPart?.data) {
      const mimeType = videoPart.mime_type || "video/mp4";
      return res.json({
        videoDataUrl: `data:${mimeType};base64,${videoPart.data}`,
      });
    }

    if (videoPart?.uri) {
      const fetchRes = await fetch(videoPart.uri, {
        headers: {
          "x-goog-api-key": process.env.GEMINI_API_KEY || "",
        },
      });
      if (!fetchRes.ok) {
        throw new Error(`Failed to fetch generated video (${fetchRes.status})`);
      }
      const arrayBuf = await fetchRes.arrayBuffer();
      const mimeType = videoPart.mime_type || "video/mp4";
      const base64 = Buffer.from(arrayBuf).toString("base64");
      return res.json({
        videoDataUrl: `data:${mimeType};base64,${base64}`,
      });
    }

    return res.status(502).json({ error: "No video output returned by the model." });
  } catch (error: any) {
    console.error("Server Video Error:", error);
    const formatted = formatGeminiError(error);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

// BCloudAI Connect: AI Moderation, Translation, Smart Replies & Summarization
app.post("/api/comms/ai", async (req, res) => {
  if (!hasApiKey()) {
    return res.status(400).json({
      error:
        "Gemini API key is not configured. Please add a valid GEMINI_API_KEY in the Settings > Secrets panel.",
    });
  }

  try {
    const { mode, text, messages, targetLanguage = "Hindi" } = req.body || {};

    if (mode === "moderate") {
      if (!text || typeof text !== "string" || !text.trim()) {
        return res.status(400).json({ error: "Text is required for moderation." });
      }
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Analyze the following enterprise communication message for policy violations including PII exposure (SSNs, credit cards, passwords, API keys), harassment/toxicity, phishing/spam, or compliance risks. Provide a redacted version if PII or secrets exist.\n\nMessage:\n"""${text}"""`,
              },
            ],
          },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              allowed: { type: Type.BOOLEAN },
              riskLevel: {
                type: Type.STRING,
                enum: ["safe", "low", "medium", "high"],
              },
              categories: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              reason: { type: Type.STRING },
              redactedText: { type: Type.STRING },
            },
            required: ["allowed", "riskLevel", "categories", "reason", "redactedText"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      if (!parsed.allowed || parsed.riskLevel === "medium" || parsed.riskLevel === "high") {
        commsBroker.recordWebhook("message.moderated", {
          riskLevel: parsed.riskLevel,
          categories: parsed.categories,
          allowed: parsed.allowed,
        });
      }
      return res.json(parsed);
    }

    if (mode === "translate") {
      if (!text || typeof text !== "string" || !text.trim()) {
        return res.status(400).json({ error: "Text is required for translation." });
      }
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Translate the following enterprise chat message accurately into ${targetLanguage}. Return only the translated text without quotes or explanations.\n\n${text}`,
              },
            ],
          },
        ],
      });
      return res.json({
        translatedText: (response.text ?? "").trim(),
        targetLanguage,
      });
    }

    if (mode === "smart-reply") {
      const historyText = Array.isArray(messages)
        ? messages
            .slice(-8)
            .map((m: any) => `${m.senderName}: ${m.text}`)
            .join("\n")
        : String(text || "");
      if (!historyText.trim()) {
        return res.status(400).json({ error: "Conversation context is required." });
      }
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Generate 3 concise, professional smart-reply suggestions for the next response in this enterprise thread:\n\n${historyText}`,
              },
            ],
          },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              suggestions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ["suggestions"],
          },
        },
      });
      const parsed = JSON.parse((response.text ?? "{}").trim());
      return res.json({ suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions.slice(0, 3) : [] });
    }

    if (mode === "summarize") {
      const historyText = Array.isArray(messages)
        ? messages
            .slice(-30)
            .map((m: any) => `${m.senderName}: ${m.text}`)
            .join("\n")
        : String(text || "");
      if (!historyText.trim()) {
        return res.status(400).json({ error: "Messages are required for summarization." });
      }
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `Summarize this enterprise communication channel thread concisely and extract clear action items:\n\n${historyText}`,
              },
            ],
          },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              actionItems: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ["summary", "actionItems"],
          },
        },
      });
      return res.json(JSON.parse((response.text ?? "{}").trim()));
    }

    return res.status(400).json({ error: "Unsupported AI mode." });
  } catch (error: any) {
    console.error("Server Comms AI Error:", error);
    const formatted = formatGeminiError(error);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

const isSafeExternalWebhookUrl = (rawUrl: string): boolean => {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host === "0.0.0.0" ||
      host.endsWith(".local") ||
      host.endsWith(".internal") ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
};

// BCloudAI Connect: HMAC-SHA256 Signed Webhook Test & Dispatch
app.post("/api/comms/webhooks/test", async (req, res) => {
  try {
    const {
      url,
      event = "message.sent",
      payload = { source: "bcloudai-connect-console", test: true },
    } = req.body || {};

    const allowedEvents = new Set<WebhookEventRecord["event"]>([
      "message.sent",
      "message.read",
      "message.moderated",
      "user.presence.changed",
      "call.started",
      "call.ended",
      "stream.updated",
    ]);

    const normalizedEvent: WebhookEventRecord["event"] = allowedEvents.has(event)
      ? event
      : "message.sent";

    const webhook = commsBroker.recordWebhook(normalizedEvent, payload);

    if (typeof url === "string" && url.trim()) {
      const targetUrl = url.trim();
      if (!isSafeExternalWebhookUrl(targetUrl)) {
        return res.status(400).json({
          error:
            "Webhook destination must be a public HTTPS URL (private/loopback addresses are blocked).",
          webhook,
        });
      }

      try {
        const delivery = await fetch(targetUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-BCloudAI-Event": webhook.event,
            "X-BCloudAI-Signature": webhook.signature,
            "X-BCloudAI-Timestamp": String(webhook.timestamp),
          },
          body: JSON.stringify(webhook),
          signal: AbortSignal.timeout(6000),
        });

        return res.json({
          ok: true,
          webhook,
          deliveryStatus: {
            delivered: delivery.ok,
            statusCode: delivery.status,
            mode: "external-https",
          },
        });
      } catch (err: any) {
        return res.json({
          ok: true,
          webhook,
          deliveryStatus: {
            delivered: false,
            statusCode: 0,
            mode: "external-https",
            error: err?.message || "External endpoint unreachable",
          },
        });
      }
    }

    return res.json({
      ok: true,
      webhook,
      deliveryStatus: {
        delivered: true,
        statusCode: 200,
        mode: "loopback-verified",
      },
    });
  } catch (error: any) {
    return res.status(500).json({ error: error?.message || "Webhook test failed." });
  }
});

// Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  // Route WebSocket upgrades cleanly across /api/live and /api/comms
  const liveWss = new WebSocketServer({ noServer: true });
  const commsWss = new WebSocketServer({ noServer: true });
  commsBroker.attach(commsWss);

  server.on("upgrade", (req, socket, head) => {
    try {
      const pathname = new URL(req.url || "/", "http://localhost").pathname;
      if (pathname === "/api/live") {
        liveWss.handleUpgrade(req, socket, head, (ws) => {
          liveWss.emit("connection", ws, req);
        });
      } else if (pathname === "/api/comms") {
        commsWss.handleUpgrade(req, socket, head, (ws) => {
          commsWss.emit("connection", ws, req);
        });
      } else {
        socket.destroy();
      }
    } catch {
      socket.destroy();
    }
  });

  liveWss.on("connection", async (ws) => {
    let session: any = null;

    const sendWsError = (message: string) => {
      if (ws.readyState === ws.OPEN) {
        ws.send(JSON.stringify({ error: message }));
      }
    };

    ws.on("message", async (data) => {
      try {
        const msg = JSON.parse(data.toString());

        if (msg.setup) {
          if (!hasApiKey()) {
            sendWsError(
              "Gemini API key is not configured. Please add a valid GEMINI_API_KEY in the Settings > Secrets panel."
            );
            ws.close();
            return;
          }

          session = await liveAi.live.connect({
            model: "gemini-4-live",
            callbacks: {
              onmessage: (message: LiveServerMessage) => {
                for (const part of message.serverContent?.modelTurn?.parts ?? []) {
                  if (part.inlineData?.data && ws.readyState === ws.OPEN) {
                    ws.send(JSON.stringify({ audio: part.inlineData.data }));
                  }
                }
                if (
                  message.serverContent?.interrupted &&
                  ws.readyState === ws.OPEN
                ) {
                  ws.send(JSON.stringify({ interrupted: true }));
                }
              },
              onclose: () => {
                if (ws.readyState === ws.OPEN) ws.close();
              },
              onerror: (err: any) => {
                const formatted = formatGeminiError(err);
                sendWsError(formatted.message);
              },
            },
            config: {
              responseModalities: [Modality.AUDIO],
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
              },
              systemInstruction:
                msg.setup.systemInstruction || "You are a helpful assistant.",
            },
          });
        } else if (session && msg.audio) {
          session.sendRealtimeInput({
            audio: { data: msg.audio, mimeType: "audio/pcm;rate=16000" },
          });
        }
      } catch (err: any) {
        console.error("WS Error:", err);
        const formatted = formatGeminiError(err);
        sendWsError(formatted.message);
      }
    });

    ws.on("close", () => {
      if (session) {
        try {
          session.close();
        } catch {
          // ignore close errors
        }
      }
    });
  });
}

startServer();
