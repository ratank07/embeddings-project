const PYTHON_AI_URL =
  process.env.PYTHON_AI_URL || "http://127.0.0.1:8001";

interface EmbeddingResponse {
  dimensions: number;
  embedding: number[];
}

interface DocumentChunk {
  id: string;
  text: string;
  source: string;
}

interface SearchResult extends DocumentChunk {
  score: number;
}

interface SearchResponse {
  query: string;
  results: SearchResult[];
}

export async function generateEmbedding(
  text: string
): Promise<number[]> {
  const response = await fetch(
    `${PYTHON_AI_URL}/embed`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(30000)
    }
  );

  if (!response.ok) {
    throw new Error(
      `Embedding service failed: ${response.status}`
    );
  }

  const data =
    await response.json() as EmbeddingResponse;

  if (data.dimensions !== 384) {
    throw new Error("Unexpected embedding dimensions");
  }

  return data.embedding;
}

export async function semanticSearch(
  query: string,
  documents: DocumentChunk[],
  topK = 3
): Promise<SearchResult[]> {
  const response = await fetch(
    `${PYTHON_AI_URL}/search`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query,
        documents,
        top_k: topK
      }),
      signal: AbortSignal.timeout(60000)
    }
  );

  if (!response.ok) {
    throw new Error(
      `Semantic search failed: ${response.status}`
    );
  }

  const data =
    await response.json() as SearchResponse;

  return data.results;
}