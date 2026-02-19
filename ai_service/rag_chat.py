# # rag_chat.py
# import os
# import openai
# from typing import Dict, List
# from vector_store import VectorStore

# OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", None)
# OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-3.5-turbo")

# def ingest_documents(chunks, vstore: VectorStore, metadata=None):
#     for c in chunks:
#         if metadata:
#             c["metadata"].update(metadata)
#     return vstore.add_documents(chunks)

# def build_prompt(query: str, docs: List[dict]):
#     context_blocks = []
#     for i, d in enumerate(docs):
#         text = d["metadata"].get("text", "")
#         src = d["metadata"].get("source", "unknown")
#         snippet = text if len(text) < 1500 else text[:1500]
#         context_blocks.append(f"Source: {src}\n\n{snippet}")
#     context = "\n\n---\n\n".join(context_blocks)
#     prompt = f"""
# You are Lexi, an assistant for lawyers. Use the provided document contexts to answer the question concisely. Cite filenames inline (e.g., [source.pdf]). If the answer is uncertain, say so and provide any relevant sources.

# CONTEXT:
# {context}

# QUESTION:
# {query}

# ANSWER:
# """
#     return prompt

# def call_openai(prompt: str):
#     openai.api_key = OPENAI_API_KEY
#     resp = openai.ChatCompletion.create(
#         model=OPENAI_MODEL,
#         messages=[{"role":"system","content":"You are a helpful legal assistant. Be concise, cite sources."},
#                   {"role":"user","content":prompt}],
#         max_tokens=600,
#         temperature=0.2
#     )
#     return resp.choices[0].message.content

# def answer_query(query: str, vstore: VectorStore, top_k: int = 4) -> Dict:
#     hits = vstore.semantic_search(query, top_k=top_k)
#     # build prompt using chunk texts in metadata
#     prompt = build_prompt(query, hits)
#     if OPENAI_API_KEY:
#         answer = call_openai(prompt)
#     else:
#         # fallback summary
#         sources = [h["metadata"].get("source") for h in hits if h["metadata"].get("source")]
#         answer = "No OpenAI key configured. Matched sources: " + ", ".join(sources)
#     sources = [h["metadata"].get("source") for h in hits if "source" in h["metadata"]]
#     return {"answer": answer, "sources": sources, "hits": hits}


import os
import openai
from typing import Dict, List
from vector_store import VectorStore
from dotenv import load_dotenv  # ✅ import dotenv

# ✅ Load environment variables from .env file
load_dotenv()

# ✅ Fetch keys after loading
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-3.5-turbo")

def ingest_documents(chunks, vstore: VectorStore, metadata=None):
    for c in chunks:
        if metadata:
            c["metadata"].update(metadata)
    return vstore.add_documents(chunks)

def build_prompt(query: str, docs: List[dict]):
    context_blocks = []
    for i, d in enumerate(docs):
        text = d["metadata"].get("text", "")
        src = d["metadata"].get("source", "unknown")
        snippet = text if len(text) < 1500 else text[:1500]
        context_blocks.append(f"Source: {src}\n\n{snippet}")
    context = "\n\n---\n\n".join(context_blocks)
    prompt = f"""
You are Lexi, an assistant for lawyers. Use the provided document contexts to answer the question concisely. Cite filenames inline (e.g., [source.pdf]). If the answer is uncertain, say so and provide any relevant sources.

CONTEXT:
{context}

QUESTION:
{query}

ANSWER:
"""
    return prompt

def call_openai(prompt: str):
    if not OPENAI_API_KEY:
        raise ValueError("❌ OpenAI API key not configured.")
    
    openai.api_key = OPENAI_API_KEY
    resp = openai.ChatCompletion.create(
        model=OPENAI_MODEL,
        messages=[
            {"role": "system", "content": "You are a helpful legal assistant. Be concise, cite sources."},
            {"role": "user", "content": prompt}
        ],
        max_tokens=600,
        temperature=0.2
    )
    return resp.choices[0].message.content

def answer_query(query: str, vstore: VectorStore, top_k: int = 4) -> Dict:
    hits = vstore.semantic_search(query, top_k=top_k)
    prompt = build_prompt(query, hits)
    
    try:
        answer = call_openai(prompt)
    except Exception as e:
        sources = [h["metadata"].get("source") for h in hits if h["metadata"].get("source")]
        answer = f"⚠️ Error calling OpenAI API: {e}. Matched sources: " + ", ".join(sources)
    
    sources = [h["metadata"].get("source") for h in hits if "source" in h["metadata"]]
    return {"answer": answer, "sources": sources, "hits": hits}
