import "dotenv/config";
import { searchSimilarChunks } from "../services/vector-store.service.js";
import { pool } from "../config/database.js";

async function main() {
  try {
    const results = await searchSimilarChunks(
      "How do I change my login password?",
      3
    );

    for (const result of results) {
      console.log("\nSource:", result.source);
      console.log("Similarity:", Number(result.similarity).toFixed(4));
      console.log("Content:", result.content);
    }
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error("Search failed:", error);
  process.exitCode = 1;
});