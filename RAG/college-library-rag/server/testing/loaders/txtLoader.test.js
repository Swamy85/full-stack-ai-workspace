
import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";

import loadTXT from "../../src/loaders/txtLoader.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sampleFile = path.resolve(
  __dirname,
  "../../../sample-documents/library_timings.txt"
);

test("TXT loader extracts actual library timings", async () => {
  const document = await loadTXT(sampleFile);

  assert.ok(document.content.length > 0);

  assert.equal(document.metadata.fileType, "txt");

  assert.ok(
    document.content.includes("Monday to Friday: 9 AM")
  );

  assert.ok(
    document.content.includes("Sunday: Closed")
  );

  assert.ok(
    document.content.includes("college ID cards")
  );
});

test("TXT loader preserves paragraph separation", async () => {
  const document = await loadTXT(sampleFile);

  assert.ok(document.content.includes("\n"));
});

test("TXT loader rejects missing files", async () => {
  await assert.rejects(
    loadTXT("missing-library-file.txt"),
    /TXT loading failed/
  );
});
