import { removeBackground as removeBackgroundLocal } from "@imgly/background-removal";

export type ProductImageVariant = "square" | "portrait";

export interface ProcessedProductImages {
  removedPreviewUrl: string;
  squareUrl: string;
  portraitUrl: string;
}

const MAX_UPLOAD_MB = 12;

function assertUploadFile(file: File) {
  if (!file.type.startsWith("image/")) {
    throw new Error("Please upload an image file.");
  }
  if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
    throw new Error(`Image is too large. Maximum size is ${MAX_UPLOAD_MB}MB.`);
  }
}

async function removeBackground(file: File): Promise<Blob> {
  return removeBackgroundLocal(file, {
    progress: () => {
      // Keep hook for potential UI progress meter.
    },
  });
}

function loadImageFromBlob(blob: Blob): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(blob);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Unable to decode processed image."));
    };
    img.src = url;
  });
}

async function composeOnWhiteCanvas(
  transparentPng: Blob,
  variant: ProductImageVariant,
): Promise<Blob> {
  const img = await loadImageFromBlob(transparentPng);
  const isSquare = variant === "square";
  const width = isSquare ? 1200 : 1000;
  const height = isSquare ? 1200 : 1400;
  const marginRatio = isSquare ? 0.12 : 0.1;
  const marginX = width * marginRatio;
  const marginY = height * marginRatio;
  const maxW = width - marginX * 2;
  const maxH = height - marginY * 2;

  const scale = Math.min(maxW / img.width, maxH / img.height);
  const drawW = img.width * scale;
  const drawH = img.height * scale;
  const x = (width - drawW) / 2;
  const y = (height - drawH) / 2;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available.");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, x, y, drawW, drawH);

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, "image/jpeg", 0.95);
  });
  if (!blob) throw new Error("Could not generate output image.");
  return blob;
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Could not encode image."));
    reader.readAsDataURL(blob);
  });
}

export async function processProductPhoto(file: File): Promise<ProcessedProductImages> {
  assertUploadFile(file);
  const removed = await removeBackground(file);
  const removedPreviewUrl = await blobToDataUrl(removed);
  const [squareBlob, portraitBlob] = await Promise.all([
    composeOnWhiteCanvas(removed, "square"),
    composeOnWhiteCanvas(removed, "portrait"),
  ]);
  const [squareUrl, portraitUrl] = await Promise.all([blobToDataUrl(squareBlob), blobToDataUrl(portraitBlob)]);

  return { removedPreviewUrl, squareUrl, portraitUrl };
}
