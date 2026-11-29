
import fs from "fs/promises";
import path from "path";
import { PDFParse } from "pdf-parse";

async function loadPDF(filePath) {
  let parser;

  try {
    // Read the PDF file as binary data.
    const fileBuffer = await fs.readFile(filePath);

    if (!fileBuffer.length) {
      throw new Error("PDF file is empty");
    }

    // Create a PDF parser using the file buffer.
    parser = new PDFParse({
      data: new Uint8Array(fileBuffer)
    });

    // Extract text from the PDF.
    const result = await parser.getText();

    // Preserve each page's text and page number.
    const pages = result.pages.map((page) => ({
      pageNumber: page.num,
      content: page.text.trim()
    }));

    // Join all page text into one document string.
    const content = pages
      .map((page) => page.content)
      .filter(Boolean)
      .join("\n\n");

    if (!content.trim()) {
      throw new Error(
        "No selectable text found. This PDF may be scanned or image-based."
      );
    }

    return {
      content,
      pages,
      metadata: {
        fileName: path.basename(filePath),
        fileType: "pdf",
        source: path.basename(filePath),
        totalPages: result.total
      }
    };

  } catch (error) {
    throw new Error(`PDF loading failed: ${error.message}`);

  } finally {
    // Release parser resources even if extraction fails.
    if (parser) {
      await parser.destroy();
    }
  }
}

export default loadPDF;
