# vector_store.py
from sentence_transformers import SentenceTransformer
import numpy as np
import faiss
import os
import pickle

EMBED_MODEL = "all-MiniLM-L6-v2"

class VectorStore:
    def __init__(self, path="./vstore"):
        self.path = path
        self.index_path = os.path.join(path, "faiss.index")
        self.meta_path = os.path.join(path, "meta.pkl")
        os.makedirs(path, exist_ok=True)
        self.model = SentenceTransformer(EMBED_MODEL)
        self.dim = self.model.get_sentence_embedding_dimension()
        if os.path.exists(self.index_path):
            self.index = faiss.read_index(self.index_path)
            with open(self.meta_path, "rb") as f:
                self.metadata = pickle.load(f)
        else:
            self.index = faiss.IndexFlatL2(self.dim)
            self.metadata = []

    def persist(self):
        faiss.write_index(self.index, self.index_path)
        with open(self.meta_path, "wb") as f:
            pickle.dump(self.metadata, f)

    def add_documents(self, docs: list):
        texts = [d["text"] for d in docs]
        if not texts:
            return 0
        embeddings = self.model.encode(texts, show_progress_bar=False, convert_to_numpy=True)
        self.index.add(np.array(embeddings).astype("float32"))
        for d in docs:
            self.metadata.append({"source": d.get("metadata", {}).get("source"), "text": d["text"], **d.get("metadata", {})})
        self.persist()
        return len(docs)

    def semantic_search(self, query: str, top_k: int = 5):
        q_emb = self.model.encode([query], convert_to_numpy=True)
        D, I = self.index.search(q_emb.astype("float32"), top_k)
        results = []
        for sc, idx in zip(D[0], I[0]):
            if idx < len(self.metadata):
                meta = self.metadata[idx]
                results.append({"score": float(sc), "metadata": meta})
        return results
