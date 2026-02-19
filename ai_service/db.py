# db.py
from sqlalchemy import create_engine, Column, Integer, Text, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker
import datetime
import os

# Use same Postgres db; adjust if you want a separate DB
DATABASE_URL = os.getenv("AI_DB_URL", "postgresql+psycopg2://lexi:mauli14@localhost:5432/lexiai")

engine = create_engine(DATABASE_URL, echo=False)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class Conversation(Base):
    __tablename__ = "ai_conversations"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=True)
    user_query = Column(Text)
    bot_response = Column(Text)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

def init_db():
    Base.metadata.create_all(bind=engine)

def save_conversation(user_id, query, response):
    db = SessionLocal()
    conv = Conversation(user_id=user_id, user_query=query, bot_response=response)
    db.add(conv)
    db.commit()
    db.refresh(conv)
    db.close()
    return conv.id

def get_conversation(conv_id):
    db = SessionLocal()
    conv = db.query(Conversation).filter(Conversation.id == conv_id).first()
    db.close()
    return conv
