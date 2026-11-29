
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { loadDocument } from "./src/loaders/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function testLoader() {
  try {
    const filePath = path.join(
      __dirname,
      "../sample-documents/library_rules.pdf"
    );

    const document = await loadDocument(filePath);

    console.log("\n--- PDF CONTENT ---");
    console.log(document.content);

    console.log("\n--- PAGE INFORMATION ---");
    console.log(document.pages);

    console.log("\n--- METADATA ---");
    console.log(document.metadata);

  } catch (error) {
    console.error("Test failed:", error.message);
  }
}

testLoader();
