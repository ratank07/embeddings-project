import {
  generateEmbedding,
  semanticSearch
} from "../services/embedding.service";

async function main() {
  const vector = await generateEmbedding(
    "How can I reset my password?"
  );

  console.log("Embedding dimensions:", vector.length);

  const documents = [
    {
      id: "doc-1",
      text: "To reset your password, open Settings > Security.",
      source: "technical-guide.txt"
    },
    {
      id: "doc-2",
      text: "Employees receive 20 annual paid leave days.",
      source: "hr-policy.txt"
    },
    {
      id: "doc-3",
      text: "If you forget your login credentials, use the password reset option.",
      source: "technical-guide.txt"
    }
  ];

  const results = await semanticSearch(
    "How can I recover my account password?",
    documents,
    3
  );

  console.log(JSON.stringify(results, null, 2));
}

main().catch(console.error);