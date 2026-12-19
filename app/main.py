from fastapi import FastAPI

from app.schemas import (
    EmbedRequest,
    EmbedBatchRequest,
    SearchRequest
)

from app.embedding_service import (
    generate_embedding,
    generate_embeddings
)

from app.search_service import semantic_search

app = FastAPI(
    title="AI Embedding Service",
    version="1.0.0"
)


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "python-ai-service"
    }


@app.post("/embed")
def embed(request: EmbedRequest):
    vector = generate_embedding(request.text)

    return {
        "dimensions": len(vector),
        "embedding": vector
    }


@app.post("/embed/batch")
def embed_batch(request: EmbedBatchRequest):
    vectors = generate_embeddings(request.texts)

    return {
        "count": len(vectors),
        "dimensions": len(vectors[0]),
        "embeddings": vectors
    }


@app.post("/search")
def search(request: SearchRequest):
    results = semantic_search(
        request.query,
        [
            document.model_dump()
            for document in request.documents
        ],
        request.top_k
    )

    return {
        "query": request.query,
        "results": results
    }