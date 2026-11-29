
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import loadMarkdown from "../../src/loaders/markdownLoader.js";

test("Markdown loader preserves headings and lists", async () => {
  const tempDirectory = await fs.mkdtemp(
    path.join(os.tmpdir(), "library-markdown-")
  );

  const filePath = path.join(
    tempDirectory,
    "library-notes.md"
  );

  try {
    const markdown = `# College Library

## Student Rules

- Maximum six books.
- One-month borrowing period.

**Late fine:** ₹1 per day per book.
`;

    await fs.writeFile(filePath, markdown, "utf-8");

    const document = await loadMarkdown(filePath);

    assert.ok(document.content.includes("# College Library"));
    assert.ok(document.content.includes("## Student Rules"));
    assert.ok(document.content.includes("- Maximum six books."));
    assert.equal(document.metadata.fileType, "md");

  } finally {
    await fs.rm(tempDirectory, {
      recursive: true,
      force: true
    });
  }
});

test("Markdown loader rejects empty files", async () => {
  const tempDirectory = await fs.mkdtemp(
    path.join(os.tmpdir(), "empty-markdown-")
  );

  const filePath = path.join(tempDirectory, "empty.md");

  try {
    await fs.writeFile(filePath, "", "utf-8");

    await assert.rejects(
      loadMarkdown(filePath),
      /Markdown loading failed: Markdown file is empty/
    );

  } finally {
    await fs.rm(tempDirectory, {
      recursive: true,
      force: true
    });
  }
});
