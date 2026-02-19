# # app.py
# from fastapi import FastAPI, UploadFile, File, Form
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# from typing import Optional
# import uvicorn
# import os

# from ingest import parse_and_chunk_file
# from vector_store import VectorStore
# from rag_chat import answer_query, ingest_documents
# from db import init_db, save_conversation, get_conversation

# # config
# BASE_DIR = os.path.dirname(__file__)
# VSTORE_PATH = os.path.join(BASE_DIR, "vstore")
# UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")
# os.makedirs(VSTORE_PATH, exist_ok=True)
# os.makedirs(UPLOAD_DIR, exist_ok=True)

# app = FastAPI(title="LexiAI - RAG Service")

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # in production lock this down
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # init DB and vector store
# init_db()
# vstore = VectorStore(path=VSTORE_PATH)

# class ChatRequest(BaseModel):
#     user_id: Optional[int] = None
#     query: str
#     top_k: int = 4

# @app.post("/ingest")
# async def ingest(file: UploadFile = File(...), case_id: Optional[int] = Form(None)):
#     """
#     Upload a file, parse -> chunk -> embed -> index into vector store.
#     """
#     content_bytes = await file.read()
#     # save original file (optional)
#     saved_path = os.path.join(UPLOAD_DIR, file.filename)
#     with open(saved_path, "wb") as f:
#         f.write(content_bytes)

#     chunks = parse_and_chunk_file(file.filename, content_bytes)
#     count = ingest_documents(chunks, vstore, metadata={"filename": file.filename, "case_id": case_id})
#     return {"status": "ok", "indexed_chunks": count, "saved_path": saved_path}

# @app.post("/chat")
# def chat(req: ChatRequest):
#     result = answer_query(req.query, vstore, top_k=req.top_k)
#     conv_id = save_conversation(req.user_id, req.query, result["answer"])
#     return {**result, "conversation_id": conv_id}

# @app.get("/search")
# def search(q: str, top_k: int = 5):
#     hits = vstore.semantic_search(q, top_k=top_k)
#     return {"query": q, "results": hits}

# @app.get("/memory/{conv_id}")
# def get_conv(conv_id: int):
#     conv = get_conversation(conv_id)
#     if not conv:
#         return {"error": "not found"}
#     return {"id": conv.id, "user_id": conv.user_id, "query": conv.user_query, "response": conv.bot_response, "created_at": conv.created_at}

# if __name__ == "__main__":
#     uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)



# from fastapi import FastAPI, UploadFile, File, Form
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# from typing import Optional
# import uvicorn
# import os

# from ingest import parse_and_chunk_file
# from vector_store import VectorStore
# from rag_chat import answer_query, ingest_documents
# from db import init_db, save_conversation, get_conversation

# # ================= CONFIG =================
# BASE_DIR = os.path.dirname(__file__)
# VSTORE_PATH = os.path.join(BASE_DIR, "vstore")
# UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")
# os.makedirs(VSTORE_PATH, exist_ok=True)
# os.makedirs(UPLOAD_DIR, exist_ok=True)

# app = FastAPI(title="LexiAI - RAG Service")

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # ⚠️ Restrict this in production
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # ================= INIT =================
# init_db()
# vstore = VectorStore(path=VSTORE_PATH)

# # ================= MODELS =================
# class ChatRequest(BaseModel):
#     user_id: Optional[int] = None
#     query: str
#     top_k: int = 4


# # ================= ROUTES =================
# @app.post("/ingest")
# async def ingest(file: UploadFile = File(...), case_id: Optional[int] = Form(None)):
#     """
#     Upload a file, parse -> chunk -> embed -> index into vector store.
#     """
#     content_bytes = await file.read()

#     # Save uploaded file
#     saved_path = os.path.join(UPLOAD_DIR, file.filename)
#     with open(saved_path, "wb") as f:
#         f.write(content_bytes)

#     # Process and store
#     chunks = parse_and_chunk_file(file.filename, content_bytes)
#     count = ingest_documents(chunks, vstore, metadata={"filename": file.filename, "case_id": case_id})
#     return {"status": "ok", "indexed_chunks": count, "saved_path": saved_path}


# @app.post("/chat")
# def chat(req: ChatRequest):
#     """
#     Chat endpoint — answers using RAG or fallback if API key missing.
#     """
#     try:
#         result = answer_query(req.query, vstore, top_k=req.top_k)
#         conv_id = save_conversation(req.user_id, req.query, result["answer"])
#         return {**result, "conversation_id": conv_id}
#     except Exception as e:
#         # graceful fallback
#         fallback_answer = (
#             "The AI service is currently running without an API key. "
#             "However, your question was received successfully.\n\n"
#             f"Query: {req.query}"
#         )
#         return {
#             "answer": fallback_answer,
#             "sources": [],
#             "hits": [],
#             "conversation_id": None,
#             "error": str(e),
#         }


# @app.get("/search")
# def search(q: str, top_k: int = 5):
#     hits = vstore.semantic_search(q, top_k=top_k)
#     return {"query": q, "results": hits}


# @app.get("/memory/{conv_id}")
# def get_conv(conv_id: int):
#     conv = get_conversation(conv_id)
#     if not conv:
#         return {"error": "not found"}
#     return {
#         "id": conv.id,
#         "user_id": conv.user_id,
#         "query": conv.user_query,
#         "response": conv.bot_response,
#         "created_at": conv.created_at,
#     }


# # ================= MAIN =================
# if __name__ == "__main__":
#     uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)



# from fastapi import FastAPI, UploadFile, File, Form
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# from openai import OpenAI
# import os
# import fitz  # PyMuPDF
# from sentence_transformers import SentenceTransformer
# import faiss
# import numpy as np
# import json

# # Initialize FastAPI app
# app = FastAPI()

# # Allow frontend access
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Initialize OpenAI client (new API)
# client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# # Initialize embedding model
# embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

# # Paths and FAISS index
# UPLOAD_DIR = "uploads"
# os.makedirs(UPLOAD_DIR, exist_ok=True)

# DIM = 384  # Embedding size for all-MiniLM-L6-v2
# index = faiss.IndexFlatL2(DIM)
# documents = []

# # ---------------------------
# # Utility Functions
# # ---------------------------

# def extract_text_from_pdf(pdf_path):
#     """Extract text from PDF using PyMuPDF"""
#     text = ""
#     with fitz.open(pdf_path) as doc:
#         for page in doc:
#             text += page.get_text("text")
#     return text


# def chunk_text(text, chunk_size=500):
#     """Split text into overlapping chunks"""
#     chunks = []
#     for i in range(0, len(text), chunk_size):
#         chunks.append(text[i:i + chunk_size])
#     return chunks


# def embed_and_store(text_chunks, source):
#     """Create embeddings and store in FAISS"""
#     global documents, index

#     embeddings = embedding_model.encode(text_chunks)
#     index.add(np.array(embeddings).astype("float32"))
#     for chunk in text_chunks:
#         documents.append({"text": chunk, "source": source})


# # ---------------------------
# # API Routes
# # ---------------------------

# @app.post("/upload/")
# async def upload_pdf(file: UploadFile = File(...)):
#     """Upload a PDF and index it"""
#     file_path = os.path.join(UPLOAD_DIR, file.filename)
#     with open(file_path, "wb") as f:
#         f.write(await file.read())

#     # Extract and chunk text
#     text = extract_text_from_pdf(file_path)
#     chunks = chunk_text(text)

#     # Store in FAISS
#     embed_and_store(chunks, source=file.filename)

#     return {
#         "status": "ok",
#         "indexed_chunks": len(chunks),
#         "saved_path": file_path
#     }


# class ChatRequest(BaseModel):
#     user_id: int = 0
#     query: str
#     top_k: int = 4


# @app.post("/chat/")
# async def chat_with_ai(request: ChatRequest):
#     """Chat endpoint — answers user queries using retrieved legal PDFs"""
#     query = request.query
#     top_k = request.top_k

#     if index.ntotal == 0:
#         return {"error": "No documents uploaded yet."}

#     # Embed query and search
#     query_embedding = embedding_model.encode([query])
#     D, I = index.search(np.array(query_embedding).astype("float32"), top_k)

#     matched_chunks = [documents[i] for i in I[0]]
#     context = "\n\n".join([c["text"] for c in matched_chunks])

#     # Build the prompt for OpenAI
#     prompt = f"""You are a legal document assistant. 
# Use the following context to answer the user's question.

# Context:
# {context}

# Question: {query}

# Answer clearly and concisely using the given information.
# """

#     try:
#         # ✅ New OpenAI API call syntax
#         response = client.chat.completions.create(
#             model="gpt-3.5-turbo",
#             messages=[
#                 {"role": "system", "content": "You are a knowledgeable legal document assistant."},
#                 {"role": "user", "content": prompt}
#             ],
#         )
#         answer = response.choices[0].message.content

#     except Exception as e:
#         answer = f"⚠️ Error calling OpenAI API: {str(e)}"

#     return {
#         "answer": answer,
#         "sources": list({c['source'] for c in matched_chunks}),
#         "hits": matched_chunks,
#         "conversation_id": request.user_id
#     }


# @app.get("/")
# async def home():
#     return {"message": "Legal AI Assistant backend is running!"}


from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv
import os
import fitz  # PyMuPDF
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np
import json

# ---------------------------
# Load environment variables
# ---------------------------
load_dotenv()  # loads .env file from project directory

# ---------------------------
# Initialize FastAPI app
# ---------------------------
app = FastAPI()

# Allow frontend access (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------
# Initialize OpenAI client (ensure API key loaded)
# ---------------------------
api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    raise ValueError("❌ OPENAI_API_KEY not found in environment. Check your .env file.")
client = OpenAI(api_key=api_key)

# ---------------------------
# Initialize Embedding Model and FAISS
# ---------------------------
embedding_model = SentenceTransformer("all-MiniLM-L6-v2")

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

DIM = 384  # Embedding size for MiniLM
index = faiss.IndexFlatL2(DIM)
documents = []

# ---------------------------
# Utility Functions
# ---------------------------

def extract_text_from_pdf(pdf_path):
    """Extract text from PDF using PyMuPDF"""
    text = ""
    with fitz.open(pdf_path) as doc:
        for page in doc:
            text += page.get_text("text")
    return text


def chunk_text(text, chunk_size=500):
    """Split text into overlapping chunks"""
    return [text[i:i + chunk_size] for i in range(0, len(text), chunk_size)]


def embed_and_store(text_chunks, source):
    """Create embeddings and store in FAISS"""
    global documents, index
    embeddings = embedding_model.encode(text_chunks)
    index.add(np.array(embeddings).astype("float32"))
    for chunk in text_chunks:
        documents.append({"text": chunk, "source": source})

# ---------------------------
# API Routes
# ---------------------------

@app.post("/upload/")
async def upload_pdf(file: UploadFile = File(...)):
    """Upload a PDF and index it"""
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as f:
        f.write(await file.read())

    text = extract_text_from_pdf(file_path)
    chunks = chunk_text(text)
    embed_and_store(chunks, source=file.filename)

    return {
        "status": "ok",
        "indexed_chunks": len(chunks),
        "saved_path": file_path
    }

class ChatRequest(BaseModel):
    user_id: int = 0
    query: str
    top_k: int = 4

@app.post("/chat/")
async def chat_with_ai(request: ChatRequest):
    """Chat endpoint — answers user queries using uploaded legal PDFs"""
    query = request.query
    top_k = request.top_k

    if index.ntotal == 0:
        return {"error": "No documents uploaded yet."}

    # Embed query and search for relevant chunks
    query_embedding = embedding_model.encode([query])
    D, I = index.search(np.array(query_embedding).astype("float32"), top_k)
    matched_chunks = [documents[i] for i in I[0]]
    context = "\n\n".join([c["text"] for c in matched_chunks])

    # Prompt for OpenAI
    prompt = f"""You are a legal document assistant.
Use the following context to answer the user's question.

Context:
{context}

Question: {query}

Answer clearly and concisely using the given information.
"""

    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a knowledgeable legal document assistant."},
                {"role": "user", "content": prompt}
            ],
        )
        answer = response.choices[0].message.content

    except Exception as e:
        answer = f"⚠️ Error calling OpenAI API: {str(e)}"

    return {
        "answer": answer,
        "sources": list({c['source'] for c in matched_chunks}),
        "hits": matched_chunks,
        "conversation_id": request.user_id
    }

@app.get("/")
async def home():
    return {"message": "✅ Legal AI Assistant backend is running!"}
