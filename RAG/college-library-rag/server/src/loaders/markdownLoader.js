
import fs from "node:fs/promises";
import path from "node:path";

async function loadMarkdown(filePath) {
  try {
    // Read Markdown as UTF-8 text.
    let content = await fs.readFile(filePath, "utf-8");

    // Remove a possible BOM.
    content = content.replace(/^\uFEFF/, "");

    // Normalize line endings.
    content = content.replace(/\r\n?/g, "\n");

    // Remove unnecessary boundary whitespace.
    content = content.trim();

    if (!content) {
      throw new Error("Markdown file is empty");
    }

    return {
      content,

      metadata: {
        fileName: path.basename(filePath),
        fileType: "md",
        source: path.basename(filePath),
        encoding: "utf-8",
        format: "markdown"
      }
    };

  } catch (error) {
    throw new Error(
      `Markdown loading failed: ${error.message}`
    );
  }
}

export default loadMarkdown;
