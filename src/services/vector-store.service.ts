import { pool } from "../config/database.js";
import { generateEmbedding } from "./embedding.service.js";

function toVectorLiteral(vector: number[]): string {
  if (
    vector.length !== 384 ||
    !vector.every(Number.isFinite)
  ) {
    throw new Error("Expected a valid 384-dimensional vector");
  }

  return `[${vector.join(",")}]`;
}

export async function storeChunk(input: {
  documentId: string;
  content: string;
  source: string;
  chunkIndex: number;
}) {
  const embedding = await generateEmbedding(input.content);
  const vector = toVectorLiteral(embedding);

  const result = await pool.query(
    `INSERT INTO document_chunks
      (document_id, content, source, chunk_index, embedding)
     VALUES ($1, $2, $3, $4, $5::vector)
     RETURNING id, document_id, source, chunk_index`,
    [
      input.documentId,
      input.content,
      input.source,
      input.chunkIndex,
      vector,
    ]
  );

  return result.rows[0];
}

export async function searchSimilarChunks(
  question: string,
  topK = 3
) {
  if (!Number.isInteger(topK) || topK < 1 || topK > 20) {
    throw new Error("topK must be between 1 and 20");
  }

  const embedding = await generateEmbedding(question);
  const vector = toVectorLiteral(embedding);

  const result = await pool.query(
    `SELECT
       id,
       document_id,
       content,
       source,
       chunk_index,
       1 - (embedding <=> $1::vector) AS similarity
     FROM document_chunks
     ORDER BY embedding <=> $1::vector
     LIMIT $2`,
    [vector, topK]
  );

  return result.rows;
}