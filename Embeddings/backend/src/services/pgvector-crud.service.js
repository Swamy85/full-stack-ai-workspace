
import { postgresPool } from "../config/postgres.js";
import { generateEmbedding } from "./embedding.service.js";
import { vectorToSql } from "../utils/vector.util.js";

// CREATE
export const createDocument = async ({
  id,
  title,
  content,
  category,
  metadata = {},
}) => {
  if (!id || !title || !content) {
    throw new Error("ID, title and content are required.");
  }

  const embedding = await generateEmbedding(content, "document");

  const result = await postgresPool.query(
    `INSERT INTO documents
      (id, title, content, category, metadata, embedding)
     VALUES ($1, $2, $3, $4, $5::jsonb, $6::vector)
     RETURNING id, title, category, created_at`,
    [
      id,
      title,
      content,
      category,
      JSON.stringify(metadata),
      vectorToSql(embedding),
    ]
  );

  return result.rows[0];
};

// READ ONE
export const getDocumentById = async (id) => {
  const result = await postgresPool.query(
    `SELECT id, title, content, category, metadata, created_at
     FROM documents
     WHERE id = $1`,
    [id]
  );

  return result.rows[0] || null;
};

// READ ALL
export const getAllDocuments = async () => {
  const result = await postgresPool.query(
    `SELECT id, title, category, created_at
     FROM documents
     ORDER BY created_at DESC`
  );

  return result.rows;
};

// UPDATE
export const updateDocument = async (
  id,
  { title, content, category, metadata = {} }
) => {
  if (!title || !content) {
    throw new Error("Title and content are required.");
  }

  const embedding = await generateEmbedding(content, "document");

  const result = await postgresPool.query(
    `UPDATE documents
     SET title = $2,
         content = $3,
         category = $4,
         metadata = $5::jsonb,
         embedding = $6::vector,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $1
     RETURNING id, title, category, updated_at`,
    [
      id,
      title,
      content,
      category,
      JSON.stringify(metadata),
      vectorToSql(embedding),
    ]
  );

  return result.rows[0] || null;
};

// DELETE
export const deleteDocument = async (id) => {
  const result = await postgresPool.query(
    `DELETE FROM documents
     WHERE id = $1
     RETURNING id`,
    [id]
  );

  return result.rowCount > 0;
};
