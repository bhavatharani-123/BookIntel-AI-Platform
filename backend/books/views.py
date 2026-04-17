from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from .models import Book, ChatHistory
from .serializers import BookListSerializer, BookDetailSerializer, ChatHistorySerializer
from .scraper import run_scraper
from .ai_engine import generate_book_insights, store_book_embeddings
from .rag import answer_question as rag_answer_question

@api_view(['GET'])
def get_books(request):
    try:
        books = Book.objects.all()
        serializer = BookListSerializer(books, many=True)
        return Response(serializer.data)
    except Exception as e:
        return Response({"error": "Failed to fetch books. Ensure DB is connected."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['GET'])
def get_book(request, pk):
    try:
        book = get_object_or_404(Book, pk=pk)
        serializer = BookDetailSerializer(book)
        return Response(serializer.data)
    except Exception as e:
        return Response({"error": "Book not found or failed to load."}, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def get_recommendations(request, pk):
    try:
        book = get_object_or_404(Book, pk=pk)
        if not book.ai_genre:
            return Response([])
        recommended = Book.objects.filter(ai_genre=book.ai_genre).exclude(pk=pk)[:5]
        serializer = BookListSerializer(recommended, many=True)
        return Response(serializer.data)
    except Exception as e:
        return Response({"error": "Failed to load recommendations."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['POST'])
def scrape_books_endpoint(request):
    try:
        new_books = run_scraper()
        for book in new_books:
            try:
                generate_book_insights(book)
                store_book_embeddings(book)
            except Exception as ml_e:
                print(f"ML Pipeline fallback logic triggered for {book.title}: {ml_e}")
                
        return Response({
            "message": f"Successfully scraped and processed {len(new_books)} books.",
            "count": len(new_books)
        })
    except Exception as e:
        return Response({"error": "Failed to scrape effectively. Connection may be blocked."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['POST'])
def ask_question(request):
    try:
        question = request.data.get('question')
        if not question:
            return Response({"error": "Question is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        result = rag_answer_question(question)
        return Response(result)
    except Exception as e:
        # Graceful UI fallback rather than raw backend failure
        return Response({
            "question": request.data.get('question', 'Unknown'),
            "answer": "Running in Demo AI Mode (Fallback Enabled). The service could not connect properly.",
            "sources": []
        }, status=status.HTTP_200_OK)

@api_view(['GET'])
def get_chat_history(request):
    try:
        history = ChatHistory.objects.all().order_by('-created_at')
        serializer = ChatHistorySerializer(history, many=True)
        return Response(serializer.data)
    except Exception as e:
        return Response({"error": "Failed to load history."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
