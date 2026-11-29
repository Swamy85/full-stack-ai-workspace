
import Document from "../models/Document.js";

import fs from "fs";
import crypto from "crypto";
import path from "path";

const calculateChecksum = (filePath) => {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash("sha256");

    const stream = fs.createReadStream(filePath);

    stream.on("data", chunk => hash.update(chunk));

    stream.on("end", () => resolve(hash.digest("hex")));

    stream.on("error", reject);
  });
};

const uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a document"
      });
    }

    const filePath = req.file.path;

    const checksum = await calculateChecksum(filePath);

    const existingDocument = await Document.findOne({
      checksum
    });

    if (existingDocument) {
      await fs.promises.unlink(filePath);

      return res.status(409).json({
        success: false,
        message: "This document already exists"
      });
    }

    const extension = path.extname(
      req.file.originalname
    ).toLowerCase();

    const fileType = extension.slice(1);

    const document = await Document.create({
      originalName: req.file.originalname,

      storedName: req.file.filename,

      fileType,

      mimeType: req.file.mimetype,

      storagePath: filePath,

      size: req.file.size,

      checksum,

      status: "uploaded"
    });

    return res.status(201).json({
      success: true,
      message: "Document uploaded successfully",
      data: document
    });

  } catch (error) {
    next(error);
  }
};

export { uploadDocument };
