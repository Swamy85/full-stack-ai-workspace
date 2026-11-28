import fs from "node:fs/promises";
import path from "node:path";
import Upload from "../models/Upload.js";

const uploadDirectory = path.resolve("uploads");

export async function saveUpload(file, title) {
  try {
    return await Upload.create({
      title: title.trim(),
      originalName: path.basename(file.originalname),
      storedName: file.filename,
      mimeType: file.mimetype,
      size: file.size
    });
  } catch (error) {
    // If saving metadata fails, remove the orphaned file.
    await fs.unlink(file.path).catch(() => {});
    throw error;
  }
}

export async function listUploads() {
  return Upload.find()
    .select("-storedName")
    .sort({ createdAt: -1 })
    .lean();
}

export async function getDownloadFile(id) {
  const upload = await Upload.findById(id);

  if (!upload) {
    return null;
  }

  return {
    upload,
    filePath: path.join(uploadDirectory, upload.storedName)
  };
}