from pydantic import BaseModel, Field


class EmbedRequest(BaseModel):
    text: str = Field(min_length=1, max_length=10000)


class EmbedBatchRequest(BaseModel):
    texts: list[str] = Field(min_length=1, max_length=100)


class DocumentChunk(BaseModel):
    id: str
    text: str = Field(min_length=1, max_length=10000)
    source: str


class SearchRequest(BaseModel):
    query: str = Field(min_length=1, max_length=2000)
    documents: list[DocumentChunk] = Field(
        min_length=1,
        max_length=500
    )
    top_k: int = Field(default=3, ge=1, le=10)