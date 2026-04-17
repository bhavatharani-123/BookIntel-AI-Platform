from django.db import models

class Book(models.Model):
    title = models.CharField(max_length=255)
    author = models.CharField(max_length=255, null=True, blank=True)
    rating = models.FloatField(null=True, blank=True)
    reviews = models.IntegerField(null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    book_url = models.URLField(max_length=500, null=True, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    genre = models.CharField(max_length=100, null=True, blank=True)
    summary = models.TextField(null=True, blank=True)
    ai_genre = models.CharField(max_length=100, null=True, blank=True)
    sentiment = models.CharField(max_length=50, null=True, blank=True)
    ai_processed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class BookChunk(models.Model):
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='chunks')
    content = models.TextField()
    embedding_id = models.CharField(max_length=255, null=True, blank=True)
    chunk_index = models.IntegerField()

    def __str__(self):
        return f"{self.book.title} - Chunk {self.chunk_index}"

class ChatHistory(models.Model):
    question = models.TextField()
    answer = models.TextField()
    sources = models.JSONField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.question[:50]
