import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const UPLOADS_ROOT = path.resolve(__dirname, "..", "uploads");
export const UPLOAD_FOLDERS = ["menu", "profiles", "restaurant", "general"];

export const isServerlessRuntime = () =>
  Boolean(
    process.env.VERCEL ||
      process.env.AWS_LAMBDA_FUNCTION_NAME ||
      process.env.SERVERLESS
  );

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB

const MIME_TO_EXT = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
  "image/avif": ".avif",
};

const DATA_IMAGE_REGEX =
  /^data:(image\/[a-zA-Z0-9+.-]+)(?:;[^;,]+)*;base64,([A-Za-z0-9+/=\s]+)$/i;

const createHttpError = (message, statusCode = 400) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

const sanitizeFolder = (folder) => {
  const clean = String(folder || "general").trim().toLowerCase();
  return UPLOAD_FOLDERS.includes(clean) ? clean : "general";
};

const sanitizePrefix = (prefix) => {
  const clean = String(prefix || "img")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 40);
  return clean || "img";
};

/**
 * Ensure `backend/src/uploads` and its category subfolders exist on disk.
 */
export const ensureUploadDirectories = () => {
  if (isServerlessRuntime()) return;

  if (!fs.existsSync(UPLOADS_ROOT)) {
    fs.mkdirSync(UPLOADS_ROOT, { recursive: true });
  }
  for (const folder of UPLOAD_FOLDERS) {
    const dir = path.join(UPLOADS_ROOT, folder);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
};

/**
 * Build a publicly accessible URL for a file saved under `backend/src/uploads`.
 */
export const buildPublicImageUrl = (req, relativePath) => {
  const normalizedRel = String(relativePath)
    .replace(/\\/g, "/")
    .replace(/^\/+/, "");
  const publicBase = process.env.PUBLIC_URL?.trim().replace(/\/+$/, "");

  if (publicBase) {
    return `${publicBase}/api/uploads/${normalizedRel}`;
  }
  if (req && typeof req.get === "function" && req.get("host")) {
    return `${req.protocol}://${req.get("host")}/api/uploads/${normalizedRel}`;
  }
  return `/api/uploads/${normalizedRel}`;
};

/**
 * Extract the relative path inside `UPLOADS_ROOT` from a local upload URL, or null.
 */
export const extractRelativeUploadPath = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== "string") return null;
  let pathname = imageUrl.trim();
  if (!pathname) return null;

  if (/^https?:\/\//i.test(pathname)) {
    try {
      pathname = new URL(pathname).pathname;
    } catch {
      return null;
    }
  } else {
    pathname = pathname.split("?")[0].split("#")[0];
  }

  for (const prefix of ["/api/uploads/", "/uploads/"]) {
    if (pathname.startsWith(prefix)) {
      try {
        const rel = decodeURIComponent(pathname.slice(prefix.length)).replace(
          /^\/+/,
          ""
        );
        return rel || null;
      } catch {
        return null;
      }
    }
  }
  return null;
};

/**
 * Save a `data:image/...;base64,...` image string into `backend/src/uploads/<folder>/`
 * and return its public URL. Existing URLs/paths are returned trimmed unchanged.
 */
export const saveImageInput = async (
  imageInput,
  { req = null, folder = "general", prefix = "img" } = {}
) => {
  if (imageInput === undefined || imageInput === null) return imageInput;
  const trimmed = String(imageInput).trim();
  if (!trimmed) return "";

  if (!trimmed.toLowerCase().startsWith("data:")) {
    return trimmed;
  }

  const match = trimmed.match(DATA_IMAGE_REGEX);
  if (!match) {
    throw createHttpError(
      "Invalid image data URL. Expected a base64-encoded image.",
      400
    );
  }

  const mimeType = match[1].toLowerCase();
  const ext = MIME_TO_EXT[mimeType];
  if (!ext) {
    throw createHttpError(
      `Unsupported image format: ${mimeType}. Allowed: jpg, png, webp, gif, svg, avif.`,
      400
    );
  }

  const base64Data = match[2].replace(/\s+/g, "");
  const buffer = Buffer.from(base64Data, "base64");
  if (!buffer.length) {
    throw createHttpError("Uploaded image data is empty.", 400);
  }
  if (buffer.length > MAX_IMAGE_BYTES) {
    throw createHttpError("Image exceeds maximum allowed size of 10MB.", 400);
  }

  // Serverless platforms (like Vercel) have read-only/ephemeral filesystems;
  // store validated base64 Data URLs directly in MongoDB.
  if (isServerlessRuntime()) {
    return trimmed;
  }

  ensureUploadDirectories();

  const safeFolder = sanitizeFolder(folder);
  const safePrefix = sanitizePrefix(prefix);
  const filename = `${safePrefix}-${Date.now()}-${crypto
    .randomBytes(4)
    .toString("hex")}${ext}`;
  const targetPath = path.join(UPLOADS_ROOT, safeFolder, filename);

  await fs.promises.writeFile(targetPath, buffer);

  return buildPublicImageUrl(req, `${safeFolder}/${filename}`);
};

/**
 * Delete a locally stored upload file if it exists inside `UPLOADS_ROOT` and is unused.
 */
export const deleteStoredImageIfUnused = async (
  imageUrl,
  isStillReferencedFn = null
) => {
  if (isServerlessRuntime()) return false;

  const relPath = extractRelativeUploadPath(imageUrl);
  if (!relPath) return false;

  const resolvedPath = path.resolve(UPLOADS_ROOT, relPath);
  if (!resolvedPath.startsWith(UPLOADS_ROOT + path.sep)) {
    return false;
  }

  if (typeof isStillReferencedFn === "function") {
    const stillUsed = await isStillReferencedFn(imageUrl);
    if (stillUsed) return false;
  }

  try {
    await fs.promises.unlink(resolvedPath);
    return true;
  } catch (err) {
    if (err.code === "ENOENT") return false;
    console.warn("[ImageStorage] Failed to delete old image:", err.message);
    return false;
  }
};
