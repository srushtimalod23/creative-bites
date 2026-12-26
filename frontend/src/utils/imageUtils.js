/**
 * Read and resize/compress an uploaded image file into a compact JPEG Data URL
 * so product photos and profile images store reliably in MongoDB without
 * hitting payload or localStorage quota limits.
 */
export function compressImageFile(
  file,
  { maxDimension = 900, quality = 0.85, maxRawBytes = 15 * 1024 * 1024 } = {},
  onSuccess,
  onError
) {
  if (!file) return;

  if (!file.type || !file.type.startsWith("image/")) {
    onError?.("Please upload a valid image file (PNG, JPG, WebP)");
    return;
  }

  if (file.size > maxRawBytes) {
    onError?.("Image file is too large (max 15MB).");
    return;
  }

  const reader = new FileReader();
  reader.onerror = () => {
    onError?.("Unable to read the selected image file.");
  };
  reader.onload = (uploadEvent) => {
    const rawDataUrl = uploadEvent.target?.result;
    if (typeof rawDataUrl !== "string") {
      onError?.("Invalid image file.");
      return;
    }

    const img = new Image();
    img.onerror = () => {
      onError?.("Unable to process the selected image file.");
    };
    img.onload = () => {
      try {
        let targetWidth = img.naturalWidth || maxDimension;
        let targetHeight = img.naturalHeight || maxDimension;

        if (targetWidth > maxDimension || targetHeight > maxDimension) {
          const scale = Math.min(maxDimension / targetWidth, maxDimension / targetHeight);
          targetWidth = Math.max(1, Math.round(targetWidth * scale));
          targetHeight = Math.max(1, Math.round(targetHeight * scale));
        }

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          onSuccess(rawDataUrl);
          return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        const compressed = canvas.toDataURL("image/jpeg", quality);
        onSuccess(compressed);
      } catch {
        onSuccess(rawDataUrl);
      }
    };
    img.src = rawDataUrl;
  };
  reader.readAsDataURL(file);
}
