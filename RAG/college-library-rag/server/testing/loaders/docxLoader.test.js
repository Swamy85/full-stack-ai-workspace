
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { loadDocument } from "../../src/loaders/index.js";

// Get the current test file's directory.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function testDOCXLoader() {
  try {
    const filePath = path.resolve(
      __dirname,
      "../../../sample-documents/book_catalog.docx"
    );

    const document = await loadDocument(filePath);

    // Verify the returned document structure.
    assert.ok(document.content.length > 0);
    assert.equal(document.metadata.fileType, "docx");
    assert.equal(
      document.metadata.fileName,
      "book_catalog.docx"
    );

    console.log("DOCX loader test passed!");

    console.log("\n--- EXTRACTED CONTENT ---");
    console.log(document.content);

    console.log("\n--- METADATA ---");
    console.log(document.metadata);

  } catch (error) {
    console.error("DOCX loader test failed:", error.message);
    process.exitCode = 1;
  }
}

testDOCXLoader();
