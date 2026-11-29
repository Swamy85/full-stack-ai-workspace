
import path from "node:path";

import loadTXT from "./txtLoader.js";
import loadPDF from "./pdfLoader.js";
import loadDOCX from "./docxLoader.js";
import loadMarkdown from "./markdownLoader.js";

async function loadDocument(filePath) {
  const extension = path.extname(filePath).toLowerCase();

  switch (extension) {
    case ".txt":
      return await loadTXT(filePath);

    case ".pdf":
      return await loadPDF(filePath);

    case ".docx":
      return await loadDOCX(filePath);

    case ".md":
    case ".markdown":
      return await loadMarkdown(filePath);

    default:
      throw new Error(
        `Unsupported document format: ${extension}`
      );
  }
}

export { loadDocument };
