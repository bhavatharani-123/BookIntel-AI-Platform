import chromadb
from chromadb.config import Settings
from .ai_engine import get_ai_client, collection, generate_embedding
from .models import ChatHistory

client = chromadb.PersistentClient(path="./chromadb_store", settings=Settings(anonymized_telemetry=False))

def answer_question(question):
    try:
        q_embedding = generate_embedding(question)
        
        results = collection.query(
            query_embeddings=[q_embedding],
            n_results=5
        )
        
        context_docs = results['documents'][0] if results['documents'] else []
        metadatas = results['metadatas'][0] if results['metadatas'] else []
        
        context_str = "\n\n".join(context_docs)
        
        sources = []
        seen = set()
        for meta in metadatas:
            book_id = meta.get('book_id')
            if book_id and book_id not in seen:
                seen.add(book_id)
                sources.append({
                    "book_id": book_id,
                    "title": meta.get('title'),
                    "author": meta.get('author')
                })

        ai_client = get_ai_client()
        if not ai_client:
            mock_ans = "Running in Demo AI Mode (Fallback Enabled). "
            if context_docs:
                mock_ans += f"Based on available library data: {context_docs[0][:300]}..."
            else:
                mock_ans += "Our database doesn't have an exact narrative match for this query yet."
            
            return {
                "question": question,
                "answer": mock_ans,
                "sources": sources,
                "created_at": None
            }

        sys_prompt = "You are a helpful book assistant. Use the provided context to answer the user's question."
        prompt = f"Context:\n{context_str}\n\nQuestion: {question}"
        
        response = ai_client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": sys_prompt},
                {"role": "user", "content": prompt}
            ]
        )
        answer = response.choices[0].message.content
        
        history = ChatHistory.objects.create(
            question=question,
            answer=answer,
            sources=sources
        )
        
        return {
            "question": history.question,
            "answer": history.answer,
            "sources": history.sources,
            "created_at": history.created_at
        }
    except Exception as e:
        print(f"Error in RAG: {e}")
        return {
            "question": question,
            "answer": "Running in Demo AI Mode (Fallback Enabled). System processing error or missing embeddings.",
            "sources": []
        }
