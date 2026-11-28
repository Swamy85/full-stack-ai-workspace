import fs from "node:fs/promises";
import {
  saveUpload,
  listUploads,
  getDownloadFile
} from "../services/uploadService.js";

export async function createUpload(req, res, next) {
  try {
    const title = req.body?.title;

    if (typeof title !== "string" || !title.trim()) {
      if (req.file) {
        await fs.unlink(req.file.path).catch(() => {});
      }

      return res.status(400).json({
        success: false,
        message: "A title is required"
      });
    }

    if (title.trim().length > 100) {
      if (req.file) {
        await fs.unlink(req.file.path).catch(() => {});
      }

      return res.status(400).json({
        success: false,
        message: "Title must be 100 characters or fewer"
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a file to upload"
      });
    }

    const upload = await saveUpload(req.file, title);

    return res.status(201).json({
      success: true,
      message: "File uploaded successfully",
      data: {
        _id: upload._id,
        title: upload.title,
        originalName: upload.originalName,
        mimeType: upload.mimeType,
        size: upload.size,
        createdAt: upload.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function getUploads(req, res, next) {
  try {
    const uploads = await listUploads();

    return res.status(200).json({
      success: true,
      count: uploads.length,
      data: uploads
    });
  } catch (error) {
    next(error);
  }
}

export async function downloadUpload(req, res, next) {
  try {
    const { id } = req.params;

    if (!/^[a-f\d]{24}$/i.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid upload ID"
      });
    }

    const result = await getDownloadFile(id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Upload not found"
      });
    }

    // Use the original name only as a download name, never as a disk path.
    return res.download(
      result.filePath,
      result.upload.originalName,
      (error) => {
        if (error && !res.headersSent) {
          next(error);
        }
      }
    );
  } catch (error) {
    next(error);
  }
}