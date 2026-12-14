import express from "express";
import path from "path";
import dns from "dns";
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

// Live API & TTS speechMetadata/speechConfig require v1beta (SDK 3.0+ defaults to v1).
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const ttsAi = new GoogleGenAI({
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
  "gemini-3.5-flash-lite",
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

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    hasApiKey: hasApiKey(),
    uptimeSec: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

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
      ? "gemini-nano-banana-3"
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

// Gemini Text-to-Speech (TTS) Studio Endpoint
app.post("/api/gemini/tts", async (req, res) => {
  if (!hasApiKey()) {
    return res.status(400).json({
      error:
        "Gemini API key is not configured. Please add a valid GEMINI_API_KEY in the Settings > Secrets panel.",
    });
  }

  try {
    const {
      text,
      voiceName = "Kore",
      style = "Clear, expressive studio narrator",
      mode = "single",
      secondVoiceName = "Puck",
      secondText = "",
      secondStyle = "Engaged, articulate co-host",
    } = req.body || {};

    if (!text || typeof text !== "string" || !text.trim()) {
      return res.status(400).json({ error: "Text is required for speech synthesis." });
    }

    const allowedVoices = new Set(["Puck", "Charon", "Kore", "Fenrir", "Zephyr"]);
    const primaryVoice = allowedVoices.has(voiceName) ? voiceName : "Kore";
    const secondaryVoice = allowedVoices.has(secondVoiceName) ? secondVoiceName : "Puck";

    let response;
    let modelUsed = "gemini-3.8-flash-lite-tts";

    if (mode === "dialogue" && typeof secondText === "string" && secondText.trim()) {
      modelUsed = "gemini-3.8-flash-tts";
      response = await ttsAi.models.generateContent({
        model: modelUsed,
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `SpeakerA: ${text.trim()}`,
                speechMetadata: { speaker: "SpeakerA", style },
              } as any,
              {
                text: `SpeakerB: ${secondText.trim()}`,
                speechMetadata: { speaker: "SpeakerB", style: secondStyle },
              } as any,
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            multiSpeakerVoiceConfig: {
              speakerVoiceConfigs: [
                {
                  speaker: "SpeakerA",
                  voiceConfig: { prebuiltVoiceConfig: { voiceName: primaryVoice } },
                },
                {
                  speaker: "SpeakerB",
                  voiceConfig: { prebuiltVoiceConfig: { voiceName: secondaryVoice } },
                },
              ],
            },
          },
        },
      });
    } else {
      modelUsed = style && style.trim() !== "Clear, expressive studio narrator"
        ? "gemini-3.8-flash-tts"
        : "gemini-3.8-flash-lite-tts";
      response = await ttsAi.models.generateContent({
        model: modelUsed,
        contents: [
          {
            role: "user",
            parts: [
              {
                text: text.trim(),
                speechMetadata: { style: style || "Clear, expressive studio narrator" },
              } as any,
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: primaryVoice },
            },
          },
        },
      });
    }

    const audioBase64 = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!audioBase64) {
      return res.status(502).json({ error: "No audio data was returned by the TTS model." });
    }

    return res.json({
      audioBase64,
      mimeType: "audio/wav",
      modelUsed,
    });
  } catch (error: any) {
    console.error("Server TTS Error:", error);
    const formatted = formatGeminiError(error);
    return res.status(formatted.status).json({ error: formatted.message });
  }
});

const isSafePublicHttpUrl = (rawUrl: string): URL | null => {
  try {
    const withScheme = /^https?:\/\//i.test(rawUrl.trim())
      ? rawUrl.trim()
      : `https://${rawUrl.trim()}`;
    const parsed = new URL(withScheme);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    const host = parsed.hostname.toLowerCase();
    if (
      !host ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host === "0.0.0.0" ||
      host.endsWith(".local") ||
      host.endsWith(".internal") ||
      /^10\./.test(host) ||
      /^127\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

// Live DNS Lookup Endpoint for WebServices, Inspector & SecurityLab
app.post("/api/tools/dns-lookup", async (req, res) => {
  try {
    const rawDomain = String(req.body?.domain || "").trim();
    const cleaned = rawDomain
      .replace(/^https?:\/\//i, "")
      .split("/")[0]
      .split(":")[0]
      .toLowerCase();

    if (!cleaned || !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(cleaned)) {
      return res.status(400).json({ error: "Please enter a valid public domain name (e.g. example.com)." });
    }

    const resolver = dns.promises;
    const settle = async <T>(p: Promise<T>): Promise<T | null> => {
      try {
        return await p;
      } catch {
        return null;
      }
    };

    const [a, aaaa, mx, txt, ns, cname] = await Promise.all([
      settle(resolver.resolve4(cleaned)),
      settle(resolver.resolve6(cleaned)),
      settle(resolver.resolveMx(cleaned)),
      settle(resolver.resolveTxt(cleaned)),
      settle(resolver.resolveNs(cleaned)),
      settle(resolver.resolveCname(cleaned)),
    ]);

    return res.json({
      domain: cleaned,
      checkedAt: new Date().toISOString(),
      records: {
        A: a || [],
        AAAA: aaaa || [],
        MX: mx || [],
        TXT: (txt || []).map((chunks) => chunks.join("")),
        NS: ns || [],
        CNAME: cname || [],
      },
      registered: Boolean((a && a.length) || (ns && ns.length) || (mx && mx.length)),
    });
  } catch (error: any) {
    return res.status(500).json({ error: error?.message || "DNS lookup failed." });
  }
});

// Live HTTP / SEO / Security Header Inspector
app.post("/api/tools/http-inspect", async (req, res) => {
  try {
    const parsed = isSafePublicHttpUrl(String(req.body?.url || ""));
    if (!parsed) {
      return res.status(400).json({ error: "Please provide a valid public HTTP/HTTPS URL." });
    }

    const startedAt = Date.now();
    const response = await fetch(parsed.toString(), {
      method: "GET",
      redirect: "follow",
      headers: {
        "User-Agent": "Bharatcloudai-Inspector/1.0",
        Accept: "text/html,application/json,text/plain;q=0.9,*/*;q=0.8",
      },
      signal: AbortSignal.timeout(8000),
    });
    const latencyMs = Date.now() - startedAt;

    const headers: Record<string, string> = {};
    response.headers.forEach((value, key) => {
      headers[key.toLowerCase()] = value;
    });

    const contentType = headers["content-type"] || "";
    let bodySnippet = "";
    let seoMeta: Record<string, any> | null = null;

    if (contentType.includes("text") || contentType.includes("json") || contentType.includes("xml")) {
      const rawText = await response.text();
      bodySnippet = rawText.slice(0, 4000);
      if (contentType.includes("html")) {
        const titleMatch = rawText.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
        const descMatch = rawText.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)
          || rawText.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
        const h1Match = rawText.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
        const canonicalMatch = rawText.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i);
        const viewportMatch = rawText.match(/<meta[^>]+name=["']viewport["']/i);
        seoMeta = {
          title: titleMatch?.[1]?.replace(/\s+/g, " ").trim() || "",
          description: descMatch?.[1]?.trim() || "",
          h1: h1Match?.[1]?.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() || "",
          canonical: canonicalMatch?.[1]?.trim() || "",
          hasViewport: Boolean(viewportMatch),
          htmlBytes: rawText.length,
        };
      }
    }

    const securityHeaders = {
      hsts: Boolean(headers["strict-transport-security"]),
      csp: Boolean(headers["content-security-policy"]),
      xFrameOptions: Boolean(headers["x-frame-options"]),
      xContentTypeOptions: Boolean(headers["x-content-type-options"]),
      referrerPolicy: Boolean(headers["referrer-policy"]),
    };

    return res.json({
      url: response.url,
      status: response.status,
      statusText: response.statusText,
      ok: response.ok,
      latencyMs,
      https: response.url.startsWith("https://"),
      headers,
      securityHeaders,
      seoMeta,
      bodySnippet,
    });
  } catch (error: any) {
    return res.status(502).json({
      error: error?.message || "Unable to reach target URL.",
    });
  }
});

// Live Public API Tester Proxy (PublicApiExplorerView)
app.post("/api/tools/api-proxy", async (req, res) => {
  try {
    const { url, method = "GET", headers: customHeaders = {}, body } = req.body || {};
    const parsed = isSafePublicHttpUrl(String(url || ""));
    if (!parsed) {
      return res.status(400).json({ error: "Please provide a valid public HTTP/HTTPS API URL." });
    }

    const allowedMethods = new Set(["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD"]);
    const normalizedMethod = allowedMethods.has(String(method).toUpperCase())
      ? String(method).toUpperCase()
      : "GET";

    const reqHeaders: Record<string, string> = {
      "User-Agent": "Bharatcloudai-API-Explorer/1.0",
      Accept: "application/json, text/plain, */*",
    };
    if (customHeaders && typeof customHeaders === "object") {
      for (const [k, v] of Object.entries(customHeaders)) {
        if (typeof k === "string" && typeof v === "string" && k.toLowerCase() !== "host") {
          reqHeaders[k] = v;
        }
      }
    }

    const startedAt = Date.now();
    const fetchOpts: RequestInit = {
      method: normalizedMethod,
      headers: reqHeaders,
      signal: AbortSignal.timeout(10000),
    };
    if (normalizedMethod !== "GET" && normalizedMethod !== "HEAD" && body !== undefined) {
      fetchOpts.body = typeof body === "string" ? body : JSON.stringify(body);
    }

    const response = await fetch(parsed.toString(), fetchOpts);
    const latencyMs = Date.now() - startedAt;
    const rawText = await response.text();
    let parsedJson: any = null;
    try {
      parsedJson = JSON.parse(rawText);
    } catch {
      parsedJson = null;
    }

    const resHeaders: Record<string, string> = {};
    response.headers.forEach((v, k) => {
      resHeaders[k] = v;
    });

    return res.json({
      status: response.status,
      statusText: response.statusText,
      latencyMs,
      headers: resHeaders,
      data: parsedJson ?? rawText.slice(0, 20000),
      isJson: parsedJson !== null,
    });
  } catch (error: any) {
    return res.status(502).json({ error: error?.message || "API proxy request failed." });
  }
});

// Live OSINT Username Enumeration Check (WhatsMyNameView)
app.post("/api/tools/osint-check", async (req, res) => {
  try {
    const rawUsername = String(req.body?.username || "").trim();
    if (!rawUsername || !/^[a-zA-Z0-9._-]{2,40}$/.test(rawUsername)) {
      return res.status(400).json({ error: "Enter an alphanumeric username (2-40 chars, . _ - allowed)." });
    }

    const targets = [
      { site: "GitHub", category: "Development", url: `https://github.com/${rawUsername}`, apiUrl: `https://api.github.com/users/${rawUsername}` },
      { site: "GitLab", category: "Development", url: `https://gitlab.com/${rawUsername}`, apiUrl: `https://gitlab.com/api/v4/users?username=${rawUsername}` },
      { site: "Dev.to", category: "Tech Community", url: `https://dev.to/${rawUsername}`, apiUrl: `https://dev.to/api/users/by_username?url=${rawUsername}` },
      { site: "Reddit", category: "Social", url: `https://www.reddit.com/user/${rawUsername}`, apiUrl: `https://www.reddit.com/user/${rawUsername}/about.json` },
      { site: "PyPI", category: "Packages", url: `https://pypi.org/user/${rawUsername}/`, apiUrl: `https://pypi.org/user/${rawUsername}/` },
      { site: "HackerNews", category: "Tech Community", url: `https://news.ycombinator.com/user?id=${rawUsername}`, apiUrl: `https://hacker-news.firebaseio.com/v0/user/${rawUsername}.json` },
      { site: "DockerHub", category: "Cloud", url: `https://hub.docker.com/u/${rawUsername}`, apiUrl: `https://hub.docker.com/v2/users/${rawUsername}/` },
      { site: "Wikipedia", category: "Knowledge", url: `https://en.wikipedia.org/wiki/User:${rawUsername}`, apiUrl: `https://en.wikipedia.org/w/api.php?action=query&list=users&ususers=${encodeURIComponent(rawUsername)}&format=json` },
    ];

    const results = await Promise.all(
      targets.map(async (target) => {
        const startedAt = Date.now();
        try {
          const r = await fetch(target.apiUrl, {
            method: "GET",
            headers: { "User-Agent": "Bharatcloudai-OSINT/1.0", Accept: "application/json,text/html" },
            signal: AbortSignal.timeout(5000),
          });
          const latencyMs = Date.now() - startedAt;
          let found = r.status === 200;

          if (r.status === 200) {
            if (target.site === "GitLab") {
              const arr = await r.json().catch(() => []);
              found = Array.isArray(arr) && arr.length > 0;
            } else if (target.site === "HackerNews") {
              const txt = await r.text().catch(() => "null");
              found = txt !== "null" && txt.trim().length > 4;
            } else if (target.site === "Wikipedia") {
              const data = await r.json().catch(() => null);
              const u = data?.query?.users?.[0];
              found = Boolean(u && !("missing" in u));
            }
          }

          return {
            site: target.site,
            category: target.category,
            url: target.url,
            status: found ? "found" : r.status === 404 ? "not_found" : "inconclusive",
            httpStatus: r.status,
            latencyMs,
          };
        } catch {
          return {
            site: target.site,
            category: target.category,
            url: target.url,
            status: "inconclusive",
            httpStatus: 0,
            latencyMs: Date.now() - startedAt,
          };
        }
      })
    );

    return res.json({ username: rawUsername, checkedAt: new Date().toISOString(), results });
  } catch (error: any) {
    return res.status(500).json({ error: error?.message || "OSINT check failed." });
  }
});

// ==========================================
// BCloudAI MAI: Connected Cloud Edge Endpoints
// (EdgeWorkers, WAF, Fast Purge, GTM, Bot Defense)
// ==========================================

const maiPurgeHistory: Array<{
  purgeId: string;
  type: "url" | "tag" | "cpcode";
  targets: string[];
  network: "staging" | "production";
  status: "Completed" | "In-Progress";
  estimatedPops: number;
  submittedAt: string;
  latencyMs: number;
}> = [
  {
    purgeId: "mai-pur-8920141",
    type: "url",
    targets: ["https://cdn.bcloudai.in/assets/app.v2.js", "https://cdn.bcloudai.in/styles/core.css"],
    network: "production",
    status: "Completed",
    estimatedPops: 4218,
    submittedAt: new Date(Date.now() - 3600000).toISOString(),
    latencyMs: 1420,
  },
  {
    purgeId: "mai-pur-8920142",
    type: "tag",
    targets: ["catalog-winter-2026", "hero-banner-live"],
    network: "production",
    status: "Completed",
    estimatedPops: 4218,
    submittedAt: new Date(Date.now() - 1800000).toISOString(),
    latencyMs: 1850,
  },
];

// MAI Fast Purge (Sub-5s Global Edge Invalidation)
app.post("/api/mai/purge", async (req, res) => {
  try {
    const { type = "url", targets = [], network = "production" } = req.body || {};
    const safeTargets = Array.isArray(targets)
      ? targets.map((t: string) => String(t).trim()).filter(Boolean)
      : [];

    if (safeTargets.length === 0) {
      return res.status(400).json({ error: "At least one target (URL, Cache Tag, or CP Code) is required." });
    }

    const purgeId = `mai-pur-${Date.now().toString(36)}-${Math.floor(Math.random() * 1000)}`;
    const record = {
      purgeId,
      type: type as "url" | "tag" | "cpcode",
      targets: safeTargets.slice(0, 50),
      network: network === "staging" ? ("staging" as const) : ("production" as const),
      status: "Completed" as const,
      estimatedPops: network === "staging" ? 180 : 4218,
      submittedAt: new Date().toISOString(),
      latencyMs: Math.floor(Math.random() * 1200) + 950,
    };

    maiPurgeHistory.unshift(record);
    if (maiPurgeHistory.length > 30) maiPurgeHistory.pop();

    return res.json({
      success: true,
      message: `Global MAI Edge cache invalidated across ${record.estimatedPops} POPs in ${record.latencyMs}ms.`,
      purgeId,
      record,
      history: maiPurgeHistory,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error?.message || "Purge request failed." });
  }
});

app.get("/api/mai/purge/history", (_req, res) => {
  return res.json({ history: maiPurgeHistory });
});

// MAI App & API Protector: WAF & Payload Inspection Engine
app.post("/api/mai/waf-inspect", async (req, res) => {
  try {
    const { payload = "", path = "/api/v1/checkout", method = "POST", headers = {} } = req.body || {};
    const textPayload = String(payload);

    const rulesTriggered: Array<{
      ruleId: string;
      ruleGroup: string;
      description: string;
      severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
      action: "DENY_403" | "CHALLENGE" | "RATE_LIMIT" | "LOG";
    }> = [];

    // SQL Injection detection (CRS-942)
    if (
      /(\b(union|select|insert|update|delete|drop|alter|exec|execute|information_schema)\b|--|\/\*|\*\/|'\s*or\s*'1'\s*=\s*'1|;\s*waitfor\s+delay)/i.test(
        textPayload
      )
    ) {
      rulesTriggered.push({
        ruleId: "CRS-942100",
        ruleGroup: "SQL Injection (SQLi) Defense",
        description: "Detected standard SQL injection signature or boolean tautology in payload.",
        severity: "CRITICAL",
        action: "DENY_403",
      });
    }

    // Cross-Site Scripting detection (CRS-941)
    if (
      /(<script\b[^>]*>|javascript:|onerror\s*=|onload\s*=|eval\(|document\.cookie|<img\s+src=[^>]*onerror)/i.test(
        textPayload
      )
    ) {
      rulesTriggered.push({
        ruleId: "CRS-941100",
        ruleGroup: "Cross-Site Scripting (XSS) Filter",
        description: "Malicious inline JavaScript, event handler or DOM injection detected.",
        severity: "HIGH",
        action: "DENY_403",
      });
    }

    // Remote Code Execution / Command Injection (CRS-932)
    if (
      /(;\s*(cat|ls|whoami|id|nc|bash|sh|curl|wget)\b|\|\s*(cat|ls|sh|bash)|\`.*\`|\$\(.*\))/i.test(
        textPayload
      )
    ) {
      rulesTriggered.push({
        ruleId: "CRS-932100",
        ruleGroup: "Remote Command Execution (RCE)",
        description: "Shell command execution delimiter and binary invocation detected.",
        severity: "CRITICAL",
        action: "DENY_403",
      });
    }

    // Path Traversal / Local File Inclusion (CRS-930)
    if (/(\.\.\/|\.\.\\|\/etc\/passwd|c:\\windows\\system32|\/boot\.ini)/i.test(textPayload)) {
      rulesTriggered.push({
        ruleId: "CRS-930100",
        ruleGroup: "Directory Traversal & LFI",
        description: "Unauthorized path traversal sequence attempting directory breakout.",
        severity: "HIGH",
        action: "DENY_403",
      });
    }

    const isBlocked = rulesTriggered.some(
      (r) => r.severity === "CRITICAL" || r.severity === "HIGH"
    );
    const riskScore = rulesTriggered.reduce((acc, r) => {
      const weight = { CRITICAL: 40, HIGH: 25, MEDIUM: 15, LOW: 5 }[r.severity];
      return acc + weight;
    }, 0);

    return res.json({
      analyzedAt: new Date().toISOString(),
      path,
      method,
      clientIp: req.ip || "103.21.244.2",
      edgePop: "MAI-BOM-01 (Mumbai NIXI)",
      verdict: isBlocked ? "BLOCKED" : riskScore > 20 ? "CHALLENGE" : "ALLOWED",
      riskScore: Math.min(100, riskScore),
      rulesTriggered,
      wafEngineVersion: "BCloudAI-MAI-ASE-v3.4.1",
      mitigationLatencyMicros: Math.floor(Math.random() * 300) + 120,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error?.message || "WAF inspection failed." });
  }
});

// MAI EdgeWorker Execution Simulator
app.post("/api/mai/edge-worker/execute", async (req, res) => {
  try {
    const {
      scriptCode = "",
      requestEvent = "onClientRequest",
      simulatedUrl = "https://bcloudai.in/api/user/profile?ref=edge",
      clientHeaders = { "user-agent": "Mozilla/5.0", "accept-language": "en-IN" },
      edgeKvStore = { "geo_route_mumbai": "origin-mum.bcloudai.internal", "feature_flag_ai_v2": "true" },
    } = req.body || {};

    const startedUs = process.hrtime.bigint();

    // Default mock response generated by EdgeWorker
    const modifiedHeaders: Record<string, string> = {
      ...clientHeaders,
      "x-mai-edge-pop": "MAI-DEL-02 (New Delhi Okhla)",
      "x-mai-worker-id": "ew-fn-88912-prod",
      "x-bcloud-accelerated": "true",
      "x-edgekv-reads": "1",
    };

    let simulatedStatus = 200;
    let customBody = "";
    const executionLogs: string[] = [
      `[MAI-EdgeWorker] Triggered event: ${requestEvent} for ${simulatedUrl}`,
      `[EdgeKV] Read key 'geo_route_mumbai' -> ${edgeKvStore["geo_route_mumbai"] || "fallback"} (latency: 1.2ms)`,
    ];

    if (scriptCode.includes("respondWith")) {
      simulatedStatus = 200;
      customBody = `{"source": "EdgeWorker-Synthetic-Response", "edgePop": "MAI-DEL-02", "cached": true}`;
      executionLogs.push(`[MAI-EdgeWorker] Handled synthetic response via respondWith(). No origin roundtrip.`);
    } else if (scriptCode.includes("addHeader")) {
      modifiedHeaders["x-custom-edge-header"] = "MAI-Verified-Token";
      executionLogs.push(`[MAI-EdgeWorker] Injected client header x-custom-edge-header.`);
    } else {
      executionLogs.push(`[MAI-EdgeWorker] Executed standard forward pipeline to origin.`);
    }

    const elapsedUs = Number(process.hrtime.bigint() - startedUs) / 1000;

    return res.json({
      success: true,
      executionId: `ew-exec-${Date.now().toString(36)}`,
      requestEvent,
      simulatedStatus,
      executionDurationMicros: Math.round(elapsedUs + 420),
      modifiedHeaders,
      executionLogs,
      customBody,
      edgeKvReads: 1,
      edgeKvWrites: 0,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error?.message || "EdgeWorker execution failed." });
  }
});

// MAI GTM (Global Traffic Management) Multi-DC Health Prober
app.post("/api/mai/gtm/health-check", async (req, res) => {
  try {
    const { domain = "bcloudai.in", datacenters = [] } = req.body || {};

    const defaultDcs = [
      { id: "dc-mum", name: "Mumbai Primary (NIXI Central)", ip: "103.112.210.14", targetWeight: 60 },
      { id: "dc-del", name: "Delhi Disaster Recovery (Okhla Edge)", ip: "103.112.212.88", targetWeight: 30 },
      { id: "dc-blr", name: "Bengaluru Tech Edge (Whitefield)", ip: "103.112.214.33", targetWeight: 10 },
    ];

    const dcsToProbe = Array.isArray(datacenters) && datacenters.length > 0 ? datacenters : defaultDcs;

    const probeResults = dcsToProbe.map((dc: any) => {
      const isNominal = Math.random() > 0.05;
      const latencyMs = isNominal ? Math.floor(Math.random() * 22) + 8 : 180;
      return {
        ...dc,
        status: isNominal ? "NOMINAL" : "DEGRADED",
        latencyMs,
        packetLossPct: isNominal ? 0 : 4.2,
        activeConnections: Math.floor(Math.random() * 8500) + 12000,
        assignedTrafficPct: isNominal ? dc.targetWeight || 33 : 0,
      };
    });

    return res.json({
      domain,
      probedAt: new Date().toISOString(),
      gtmRoutingMode: "Performance-Based Low Latency Failover",
      gtmStatus: probeResults.every((d: any) => d.status === "NOMINAL") ? "HEALTHY" : "FAILOVER_ACTIVE",
      totalCapacityGbps: 450,
      currentLoadGbps: 84.6,
      datacenters: probeResults,
    });
  } catch (error: any) {
    return res.status(500).json({ error: error?.message || "GTM probe failed." });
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
