function required(name: string): string {
  const value = import.meta.env[name] as string | undefined;
  if (!value || !value.trim()) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value.trim();
}

export function getRemoveBgApiKey(): string {
  return required("VITE_REMOVEBG_API_KEY");
}

export function getCloudinaryCloudName(): string {
  return required("VITE_CLOUDINARY_CLOUD_NAME");
}

export function getCloudinaryUploadPreset(): string {
  return required("VITE_CLOUDINARY_UPLOAD_PRESET");
}
