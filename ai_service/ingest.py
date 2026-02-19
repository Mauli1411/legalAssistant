# ingest.py
from typing import List, Dict
from PyPDF2 import PdfReader
import docx
import io
import re

def chunk_text(text: str, chunk_size_words: int = 400, overlap_words: int = 80):
    tokens = text.split()
    chunks = []
    i = 0
    while i < len(tokens):
        chunk = " ".join(tokens[i:i+chunk_size_words])
        chunks.append(chunk)
        i += chunk_size_words - overlap_words
    return chunks

def parse_pdf_bytes(filename: str, data: bytes) -> str:
    reader = PdfReader(io.BytesIO(data))
    pages = []
    for p in reader.pages:
        pages.append(p.extract_text() or "")
    return "\n".join(pages)

def parse_docx_bytes(data: bytes) -> str:
    doc = docx.Document(io.BytesIO(data))
    return "\n".join([p.text for p in doc.paragraphs])

def parse_and_chunk_file(filename: str, data: bytes):
    lower = filename.lower()
    if lower.endswith(".pdf"):
        text = parse_pdf_bytes(filename, data)
    elif lower.endswith(".docx"):
        text = parse_docx_bytes(data)
    else:
        try:
            text = data.decode("utf-8")
        except:
            text = ""
    text = re.sub(r"\s+", " ", text).strip()
    if not text:
        return []
    chunks = chunk_text(text, chunk_size_words=400, overlap_words=80)
    return [{"text": c, "metadata": {"source": filename, "length": len(c)}} for c in chunks]
