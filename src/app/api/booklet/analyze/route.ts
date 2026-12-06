import type { NextResponse } from "next/server";
import { MAX_IMAGE_BYTES } from "@/application/bookletUpload";
import {
  ApiRequestError,
  apiJson,
  readBookletImage,
  readJsonObject,
} from "@/infrastructure/apiRequest";
import { InferenceError, readBookletText } from "@/infrastructure/foundryClient";

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = await readJsonObject(request, 4 * Math.ceil(MAX_IMAGE_BYTES / 3) + 4096);
    const image = readBookletImage(body);
    const text = await readBookletText(image, request.signal);
    return apiJson({ text });
  } catch (error) {
    if (error instanceof ApiRequestError) {
      return apiJson({ error: error.message }, error.status);
    }
    const status = error instanceof InferenceError ? error.status : 502;
    const message = status === 422
      ? "This page contains more text than can be reviewed at once. Crop it into smaller sections."
      : "The image could not be transcribed. Retry the scan or choose a clearer image.";
    return apiJson({ error: message }, status);
  }
}
