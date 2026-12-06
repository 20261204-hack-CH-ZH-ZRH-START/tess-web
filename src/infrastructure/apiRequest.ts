import { Buffer } from "node:buffer";
import { NextResponse } from "next/server";
import { MAX_IMAGE_BYTES } from "@/application/bookletUpload";

export class ApiRequestError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export function apiJson(data: unknown, status = 200): NextResponse {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function readJsonObject(
  request: Request,
  maxBytes: number,
): Promise<Record<string, unknown>> {
  if (Number(request.headers.get("content-length")) > maxBytes) {
    throw new ApiRequestError(413, "Request body exceeds the size limit.");
  }
  if (!request.body) throw new ApiRequestError(400, "A JSON body is required.");

  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value.byteLength;
      if (bytes > maxBytes) {
        void reader.cancel().catch(() => undefined);
        throw new ApiRequestError(413, "Request body exceeds the size limit.");
      }
      text += decoder.decode(chunk.value, { stream: true });
    }
    const body: unknown = JSON.parse(text + decoder.decode());
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new ApiRequestError(400, "Expected a JSON object.");
    }
    return body as Record<string, unknown>;
  } catch (error) {
    if (error instanceof ApiRequestError) throw error;
    throw new ApiRequestError(400, "The JSON request body could not be read.");
  } finally {
    reader.releaseLock();
  }
}

function detectImageType(bytes: Buffer): string | undefined {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  if (bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") {
    return "image/png";
  }
  const header = bytes.subarray(0, 6).toString("latin1");
  if (header === "GIF87a" || header === "GIF89a") return "image/gif";
  if (
    bytes.subarray(0, 4).toString("latin1") === "RIFF" &&
    bytes.subarray(8, 12).toString("latin1") === "WEBP"
  ) {
    return "image/webp";
  }
}

export function readBookletImage(body: Record<string, unknown>): {
  mimeType: string;
  base64Data: string;
} {
  const data = body.base64Data;
  if (typeof data !== "string" || !data.length) {
    throw new ApiRequestError(400, "Select a nonempty image.");
  }
  if (data.length > 4 * Math.ceil(MAX_IMAGE_BYTES / 3)) {
    throw new ApiRequestError(413, "The image exceeds the 6 MiB limit.");
  }
  if (data.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) {
    throw new ApiRequestError(400, "The image data is invalid.");
  }
  const bytes = Buffer.from(data, "base64");
  if (bytes.toString("base64") !== data) {
    throw new ApiRequestError(400, "The image data is invalid.");
  }
  const mimeType = detectImageType(bytes);
  const declared =
    typeof body.mimeType === "string" ? body.mimeType.toLowerCase() : "";
  const expected = declared === "image/jpg" ? "image/jpeg" : declared;
  if (!mimeType || mimeType !== expected) {
    throw new ApiRequestError(
      415,
      "Upload a JPEG, PNG, WebP, or GIF with matching image content.",
    );
  }
  return { base64Data: data, mimeType };
}
