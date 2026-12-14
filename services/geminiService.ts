import type { AttachedFile, Source, ModelConfig, DreamInterpretation } from '../types';
import { GEMINI_MODEL_FLASH } from '../constants';

const parseErrorMessage = async (response: Response, fallback: string): Promise<string> => {
  try {
    const data = await response.json();
    if (data && typeof data.error === 'string' && data.error.trim()) {
      return data.error;
    }
  } catch {
    // ignore JSON parse failures on non-JSON error responses
  }
  return `${fallback} (HTTP ${response.status})`;
};

export const generateContent = async (
  prompt: string,
  files: AttachedFile[] = [],
  modelConfig: ModelConfig = {
    model: GEMINI_MODEL_FLASH,
    temperature: 0.7,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 2048,
    systemInstruction: '',
  },
): Promise<{ text: string; sources: Source[] }> => {
  try {
    const response = await fetch("/api/gemini/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, files, modelConfig }),
    });
    if (!response.ok) {
      throw new Error(await parseErrorMessage(response, "Failed to generate content"));
    }
    return await response.json();
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

export const generateImage = async (
  prompt: string,
  quality: '1K' | '2K' | '4K' = '1K',
  aspectRatio: '1:1' | '16:9' | '9:16' | '3:4' | '4:3' = '1:1',
): Promise<string> => {
  try {
    const response = await fetch("/api/gemini/image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, quality, aspectRatio }),
    });
    if (!response.ok) {
      throw new Error(await parseErrorMessage(response, "Failed to generate image"));
    }
    const res = await response.json();
    return res.data;
  } catch (error) {
    console.error("Image Generation Error:", error);
    throw error;
  }
};

export const interpretDream = async (description: string): Promise<DreamInterpretation> => {
  const response = await fetch("/api/gemini/dream", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description }),
  });
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "Failed to interpret dream"));
  }
  return await response.json();
};

export const getSymbolMeaning = async (symbol: string): Promise<string> => {
  const res = await generateContent(`Meaning of dream symbol: ${symbol}`, [], {
    model: GEMINI_MODEL_FLASH,
    temperature: 0.7,
    maxOutputTokens: 500,
  });
  return res.text;
};

export const analyzeSeo = async (url: string, keyword: string) => {
  return generateContent(`SEO audit for ${url} with keyword: ${keyword}`, [], {
    model: GEMINI_MODEL_FLASH,
    temperature: 0.2,
    maxOutputTokens: 2048,
  });
};

export const runInspectorAnalysis = async (target: string, type: string) => {
  return generateContent(`OSINT analysis (${type}) for target: ${target}`, [], {
    model: GEMINI_MODEL_FLASH,
    temperature: 0.1,
    maxOutputTokens: 3000,
  });
};

export const analyzeCustomerFeedback = async (content: string, instructions: string) => {
  return generateContent(`Analyze feedback: ${content}. Instructions: ${instructions}`, [], {
    model: GEMINI_MODEL_FLASH,
    temperature: 0.3,
    maxOutputTokens: 2048,
  });
};

export const analyzeBrandCompliance = async (file: AttachedFile, checklist: string) => {
  return generateContent(`Brand compliance audit with checklist: ${checklist}`, [file], {
    model: GEMINI_MODEL_FLASH,
    temperature: 0.2,
    maxOutputTokens: 2048,
  });
};

export const analyzeCompetitors = async (myUrl: string, urls: string[]) => {
  return generateContent(`Competitor analysis: ${myUrl} vs ${urls.join(', ')}`, [], {
    model: GEMINI_MODEL_FLASH,
    temperature: 0.4,
    maxOutputTokens: 3000,
  });
};

export const generateVideo = async (
  prompt: string,
  aspectRatio: '16:9' | '9:16' = '16:9',
): Promise<string> => {
  const response = await fetch("/api/gemini/video/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, aspectRatio }),
  });
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "Failed to generate video"));
  }
  const data = await response.json();
  return data.videoDataUrl;
};

export interface TtsSynthesisResult {
  audioBase64: string;
  mimeType: string;
  modelUsed: string;
}

export const generateSpeech = async (params: {
  text: string;
  voiceName?: string;
  style?: string;
  mode?: 'single' | 'dialogue';
  secondVoiceName?: string;
  secondText?: string;
  secondStyle?: string;
}): Promise<TtsSynthesisResult> => {
  const response = await fetch("/api/gemini/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "Failed to synthesize speech"));
  }
  return await response.json();
};

export const lookupDnsRecords = async (domain: string) => {
  const response = await fetch("/api/tools/dns-lookup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ domain }),
  });
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "DNS lookup failed"));
  }
  return await response.json();
};

export const inspectHttpTarget = async (url: string) => {
  const response = await fetch("/api/tools/http-inspect", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "HTTP inspection failed"));
  }
  return await response.json();
};

export const checkOsintProfiles = async (username: string) => {
  const response = await fetch("/api/tools/osint-check", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username }),
  });
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "OSINT check failed"));
  }
  return await response.json();
};

export const proxyApiRequest = async (params: {
  url: string;
  method?: string;
  headers?: Record<string, string>;
  body?: unknown;
}) => {
  const response = await fetch("/api/tools/api-proxy", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, "API proxy request failed"));
  }
  return await response.json();
};
