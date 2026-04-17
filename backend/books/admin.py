from django.contrib import admin
from .models import Book, BookChunk, ChatHistory

@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'genre', 'ai_genre', 'sentiment', 'ai_processed')

@admin.register(BookChunk)
class BookChunkAdmin(admin.ModelAdmin):
    list_display = ('book', 'chunk_index')

@admin.register(ChatHistory)
class ChatHistoryAdmin(admin.ModelAdmin):
    list_display = ('question', 'created_at')
