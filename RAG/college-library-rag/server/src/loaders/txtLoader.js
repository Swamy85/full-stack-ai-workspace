
import fs from "node:fs/promises";
import path from "node:path";

async function loadTXT(filePath) {
  try {
    // Read the file as UTF-8 text.
    let content = await fs.readFile(filePath, "utf-8");

    // Remove a possible UTF-8 BOM.
    content = content.replace(/^\uFEFF/, "");

    // Normalize Windows and old Mac line endings.
    content = content.replace(/\r\n?/g, "\n");

    // Remove unnecessary spaces at the document boundaries.
    content = content.trim();

    // Reject empty documents.
    if (!content) {
      throw new Error("TXT file is empty");
    }

    return {
      content,

      metadata: {
        fileName: path.basename(filePath),
        fileType: "txt",
        source: path.basename(filePath),
        encoding: "utf-8"
      }
    };

  } catch (error) {
    throw new Error(
      `TXT loading failed: ${error.message}`
    );
  }
}

export default loadTXT;
