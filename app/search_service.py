import numpy as np

from app.embedding_service import (
    generate_embedding,
    generate_embeddings
)


def semantic_search(
    query: str,
    documents: list[dict],
    top_k: int = 3
):
    query_vector = np.array(
        generate_embedding(query)
    )

    texts = [
        document["text"]
        for document in documents
    ]

    document_vectors = np.array(
        generate_embeddings(texts)
    )

    scores = document_vectors @ query_vector

    results = []

    for index, score in enumerate(scores):
        results.append({
            "id": documents[index]["id"],
            "text": documents[index]["text"],
            "source": documents[index]["source"],
            "score": float(score)
        })

    results.sort(
        key=lambda item: item["score"],
        reverse=True
    )

    return results[:top_k]