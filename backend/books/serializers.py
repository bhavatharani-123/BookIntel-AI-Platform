from rest_framework import serializers
from .models import Book, BookChunk, ChatHistory

class BookListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = ['id', 'title', 'author', 'rating', 'reviews', 'description', 
                  'book_url', 'price', 'genre', 'summary', 'ai_genre', 
                  'sentiment', 'ai_processed', 'created_at']

class BookDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = '__all__'

class ChatHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = ChatHistory
        fields = '__all__'
