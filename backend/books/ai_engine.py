import os
import json
import logging
from openai import OpenAI
from sentence_transformers import SentenceTransformer
import chromadb
from chromadb.config import Settings
from dotenv import load_dotenv

load_dotenv()
logger = logging.getLogger(__name__)

chroma_client = chromadb.PersistentClient(path="./chromadb_store", settings=Settings(anonymized_telemetry=False))
collection = chroma_client.get_or_create_collection(name="book_chunks")

model = SentenceTransformer('all-MiniLM-L6-v2')

def get_ai_client():
    try:
        api_key = os.getenv("OPENAI_API_KEY", "")
        if not api_key or api_key == "your_key_here":
            logger.warning("Valid OPENAI_API_KEY not found. Skipping real AI calls.")
            return None
        return OpenAI(
            base_url="http://localhost:1234/v1",
            api_key="lm-studio"
        )
    except Exception as e:
        logger.error(f"Error getting AI client: {e}")
        return None

def fallback_smart_insights(book):
    desc = book.description or ""
    summary_words = desc.split()[:40]
    
    sentences = [s.strip() + "." for s in desc.split('.') if s.strip()]
    if sentences:
        summary = " ".join(sentences[:3])
    else:
        summary = " ".join(summary_words) + ("..." if len(desc.split()) > 40 else "")
    
    sentiment = "Neutral"
    lower_desc = desc.lower()
    
    pos_words = ['great', 'excellent', 'amazing', 'beautiful', 'wonderful', 'good', 'love', 'best', 'brilliant', 'delightful']
    neg_words = ['bad', 'terrible', 'awful', 'horrible', 'worst', 'boring', 'hate', 'sad', 'tragic', 'disappointing']
    
    pos_count = sum(1 for w in pos_words if w in lower_desc)
    neg_count = sum(1 for w in neg_words if w in lower_desc)
    
    if pos_count > neg_count:
        sentiment = "Positive"
    elif neg_count > pos_count:
        sentiment = "Negative"
        
    genre = book.genre
    if "love" in lower_desc or "romance" in lower_desc: genre = "Romance"
    elif "war" in lower_desc or "history" in lower_desc: genre = "History"
    elif "magic" in lower_desc or "fantasy" in lower_desc: genre = "Fantasy"
    elif "mystery" in lower_desc or "murder" in lower_desc: genre = "Mystery"
        
    book.summary = f"AI Insights generated (Demo Mode). {summary}"
    book.ai_genre = genre
    book.sentiment = sentiment
    book.ai_processed = True
    book.save()

def generate_book_insights(book):
    if book.ai_processed:
        return
    
    client = get_ai_client()
    if not client:
        fallback_smart_insights(book)
        return

    sys_prompt = "You are an AI book analyzer. Return JSON with 'summary' (around 50 words), 'ai_genre' (1-2 words), and 'sentiment' (Positive, Neutral, or Negative)."
    prompt = f"Analyze this book:\nTitle: {book.title}\nDescription: {book.description}\nGenre: {book.genre}"
    
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": sys_prompt},
                {"role": "user", "content": prompt}
            ],
            response_format={"type": "json_object"}
        )
        content = response.choices[0].message.content
        data = json.loads(content)
        
        book.summary = data.get('summary', '')
        book.ai_genre = data.get('ai_genre', '')
        book.sentiment = data.get('sentiment', 'Neutral')
        book.ai_processed = True
        book.save()
    except Exception as e:
        logger.error(f"Error generating insights: {e}")
        fallback_smart_insights(book)

def generate_embedding(text):
    return model.encode(text).tolist()

def store_book_embeddings(book):
    from .models import BookChunk
    try:
        words = book.description.split() if book.description else []
        chunk_size = 200
        overlap = 50
        chunks = []
        
        if not words:
            chunks.append(book.title)
        else:
            for i in range(0, len(words), chunk_size - overlap):
                chunk = " ".join(words[i:i + chunk_size])
                chunks.append(chunk)
                
        for idx, content in enumerate(chunks):
            embedding = generate_embedding(content)
            c_id = f"book_{book.id}_chunk_{idx}"
            
            book_chunk, created = BookChunk.objects.get_or_create(
                book=book,
                chunk_index=idx,
                defaults={'content': content, 'embedding_id': c_id}
            )
            if not created:
                book_chunk.content = content
                book_chunk.embedding_id = c_id
                book_chunk.save()
                
            collection.upsert(
                ids=[c_id],
                embeddings=[embedding],
                documents=[content],
                metadatas=[{"book_id": book.id, "title": book.title, "author": book.author or "Unknown"}]
            )
    except Exception as e:
        logger.error(f"Error storing embedding: {e}")
