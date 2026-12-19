from sentence_transformers import SentenceTransformer

MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"

model = SentenceTransformer(
    MODEL_NAME,
    device="cpu"
)


def generate_embedding(text: str) -> list[float]:
    vector = model.encode(
        text,
        normalize_embeddings=True
    )

    return vector.tolist()


def generate_embeddings(
    texts: list[str]
) -> list[list[float]]:
    vectors = model.encode(
        texts,
        normalize_embeddings=True,
        batch_size=16
    )

    return vectors.tolist()