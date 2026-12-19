import "dotenv/config";
import { storeChunk } from "../services/vector-store.service.js";
import { pool } from "../config/database.js";

const chunks = [
  {
    documentId: "technical-guide-v1",
    source: "technical-guide.txt",
    chunkIndex: 0,
    content:
      "To reset your password, open Settings, navigate to Security, and select Change Password. Passwords must contain at least 12 characters with uppercase, lowercase, number and special character.",
  },
  {
    documentId: "hr-policy-v1",
    source: "hr-policy.txt",
    chunkIndex: 0,
    content:
      "Employees receive 20 annual paid leave days. Submit leave requests at least 5 working days in advance. Manager approval is required.",
  },
  {
    documentId: "hr-policy-v1",
    source: "hr-policy.txt",
    chunkIndex: 1,
    content:
      "Employees receive 10 sick leave days. A medical certificate is required for more than 2 consecutive working days of sick leave.",
  },
];

async function main() {
  try {
    for (const chunk of chunks) {
      const saved = await storeChunk(chunk);
      console.log("Inserted:", saved);
    }
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error("Ingestion failed:", error);
  process.exitCode = 1;
});