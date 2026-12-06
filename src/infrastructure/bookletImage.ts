import { MAX_IMAGE_BYTES } from "@/application/bookletUpload";

const MAX_SOURCE_BYTES = 64 * 1024 * 1024;
const MAX_RENDER_EDGE = 4096;

export class BookletImageError extends Error {
  constructor(readonly code: "tooLarge" | "parseError") {
    super(code);
  }
}

function sourceType(header: Uint8Array): string | undefined {
  const bytes = String.fromCharCode(...header);
  if (bytes.startsWith("\xff\xd8\xff")) return "image/jpeg";
  if (bytes.startsWith("\x89PNG\r\n\x1a\n")) return "image/png";
  if (bytes.startsWith("RIFF") && bytes.slice(8, 12) === "WEBP") {
    return "image/webp";
  }
  if (bytes.startsWith("GIF87a") || bytes.startsWith("GIF89a")) {
    return "image/gif";
  }
  if (bytes.startsWith("BM")) return "image/bmp";
  if (
    ["II*\0", "II+\0", "MM\0*", "MM\0+"].some((tag) => bytes.startsWith(tag))
  ) {
    return "image/tiff";
  }
  if (bytes.startsWith("\x00\x00\x01\x00")) return "image/x-icon";
  if (bytes.slice(4, 8) === "ftyp") {
    if (/avif|avis/.test(bytes.slice(8))) return "image/avif";
    if (/hei[cx]|hev[cx]/.test(bytes.slice(8))) return "image/heic";
    return "image/heif";
  }
  if (bytes.startsWith("\xff\x0a") || bytes.slice(4, 8) === "JXL ") {
    return "image/jxl";
  }
  if (bytes.slice(4, 8) === "jP  " || bytes.startsWith("\xff\x4f\xff\x51")) {
    return "image/jp2";
  }
  return undefined;
}

function asBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new BookletImageError("parseError"));
    reader.onload = () => {
      const data =
        typeof reader.result === "string" && reader.result.split(",")[1];
      if (data) resolve(data);
      else reject(new BookletImageError("parseError"));
    };
    reader.readAsDataURL(blob);
  });
}

async function renderJpeg(image: HTMLImageElement): Promise<Blob> {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new BookletImageError("parseError");
  let scale = Math.min(
    1,
    MAX_RENDER_EDGE / Math.max(image.naturalWidth, image.naturalHeight),
  );
  try {
    while (true) {
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      context.fillStyle = "white";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const jpeg = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.91),
      );
      if (!jpeg?.size) throw new BookletImageError("parseError");
      if (jpeg.size <= MAX_IMAGE_BYTES) return jpeg;
      scale *= 0.75;
    }
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

export async function readBookletImage(file: File): Promise<{
  mimeType: string;
  base64Data: string;
}> {
  if (file.size > MAX_SOURCE_BYTES) throw new BookletImageError("tooLarge");
  const header = new Uint8Array(await file.slice(0, 40).arrayBuffer());
  const mimeType = sourceType(header);
  if (!mimeType) throw new BookletImageError("parseError");
  const blob = file.slice(0, file.size, mimeType);
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    if (!image.naturalWidth || !image.naturalHeight) {
      throw new BookletImageError("parseError");
    }
    // Upload only the rendered pixels; the original may carry GPS or document metadata.
    const upload = await renderJpeg(image);
    return { mimeType: upload.type, base64Data: await asBase64(upload) };
  } catch {
    throw new BookletImageError("parseError");
  } finally {
    URL.revokeObjectURL(url);
  }
}
