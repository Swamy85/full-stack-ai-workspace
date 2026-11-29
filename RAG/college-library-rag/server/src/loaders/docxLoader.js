
import fs from "node:fs/promises";
import path from "node:path";
import mammoth from "mammoth";

async function loadDOCX(filePath) {
  try {
    // Read the DOCX file as binary data.
    const fileBuffer = await fs.readFile(filePath);

    if (!fileBuffer.length) {
      throw new Error("DOCX file is empty");
    }

    // Extract raw text using Mammoth.
    const result = await mammoth.extractRawText({
      buffer: fileBuffer
    });

    // Get the extracted text.
    const content = result.value.trim();

    if (!content) {
      throw new Error("No readable text found in DOCX");
    }

    return {
      content,

      metadata: {
        fileName: path.basename(filePath),
        fileType: "docx",
        source: path.basename(filePath),
        warnings: result.messages
      }
    };

  } catch (error) {
    throw new Error(
      `DOCX loading failed: ${error.message}`
    );
  }
}

export default loadDOCX;
