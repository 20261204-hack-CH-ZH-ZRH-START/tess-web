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
  readonly foundryBaseUrl: string;
  readonly foundryApiKey: string;
  readonly foundryDeployment: string;
  readonly foundryMaxConcurrent: number;
  readonly foundryRequestsPerMinute: number;
  readonly diarizationModelId: string;
}

const DEFAULT_VIMEO_ID = "1253006983";

function positiveInteger(value: string | undefined, fallback: number): number {
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : fallback;
}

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
    foundryBaseUrl: process.env.OPENAI_API_BASE_URL?.trim() ?? "",
    foundryApiKey: process.env.AZURE_OPENAI_API_KEY?.trim() ?? "",
    foundryDeployment: process.env.AZURE_OPENAI_DEPLOYMENT?.trim() ?? "",
    foundryMaxConcurrent: positiveInteger(process.env.FOUNDRY_MAX_CONCURRENT, 8),
    foundryRequestsPerMinute: positiveInteger(process.env.FOUNDRY_REQUESTS_PER_MINUTE, 60),
    diarizationModelId:
      process.env.DIARIZATION_MODEL_ID ?? "nvidia/Nemotron-3-Diarization",
  };
}
