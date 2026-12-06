export interface PublicEnvConfig {
  readonly appUrl: string;
  readonly apiBaseUrl: string;
  readonly wsUrl: string;
  readonly vimeoEmbedUrl: string;
  readonly vimeoWatchUrl: string;
}

export interface ServerEnvConfig extends PublicEnvConfig {
  readonly tessBackInternalUrl: string;
  readonly tessAiCoreUrl: string;
  readonly tessAiCovenantUrl: string;
  readonly tessDiarizationUrl: string;
  readonly googleApiKey: string;
  readonly geminiModel: string;
  readonly diarizationModelId: string;
  readonly geminiGenerateEndpoint: string;
}

const DEFAULT_VIMEO_ID = "1253006983";
const GEMINI_API_ORIGIN = "https://generativelanguage.googleapis.com";

export function getPublicEnv(): PublicEnvConfig {
  const vimeoEmbed =
    process.env.NEXT_PUBLIC_VIMEO_EMBED_URL ??
    `https://player.vimeo.com/video/${DEFAULT_VIMEO_ID}`;
  const vimeoWatch =
    process.env.NEXT_PUBLIC_VIMEO_WATCH_URL ??
    `https://vimeo.com/${DEFAULT_VIMEO_ID}`;

  return {
    appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "",
    apiBaseUrl:
      process.env.NEXT_PUBLIC_API_BASE_URL ??
      process.env.NEXT_PUBLIC_API_URL ??
      process.env.NEXT_PUBLIC_BACKEND_URL ??
      "",
    wsUrl: process.env.NEXT_PUBLIC_WS_URL ?? "",
    vimeoEmbedUrl: vimeoEmbed,
    vimeoWatchUrl: vimeoWatch,
  };
}

export function getServerEnv(): ServerEnvConfig {
  const pub = getPublicEnv();
  const geminiModel = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";
  const rawKey = process.env.GOOGLE_API_KEY ?? "";
  const googleApiKey =
    rawKey === "replace-with-real-key" || rawKey === "changeme"
      ? ""
      : rawKey.trim();

  return {
    ...pub,
    tessBackInternalUrl:
      process.env.TESS_BACK_INTERNAL_URL ??
      process.env.TESS_BACK_URL ??
      process.env.BACKEND_INTERNAL_URL ??
      pub.apiBaseUrl,
    tessAiCoreUrl: process.env.TESS_AI_CORE_URL ?? "",
    tessAiCovenantUrl: process.env.TESS_AI_COVENANT_URL ?? "",
    tessDiarizationUrl: process.env.TESS_DIARIZATION_URL ?? "",
    googleApiKey,
    geminiModel,
    diarizationModelId:
      process.env.DIARIZATION_MODEL_ID ?? "nvidia/Nemotron-3-Diarization",
    geminiGenerateEndpoint: `${GEMINI_API_ORIGIN}/v1beta/models/${encodeURIComponent(geminiModel)}:generateContent`,
  };
}
