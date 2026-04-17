from django.urls import path
from . import views

urlpatterns = [
    path('books/', views.get_books, name='get_books'),
    path('books/<int:pk>/', views.get_book, name='get_book'),
    path('books/<int:pk>/recommend/', views.get_recommendations, name='get_recommendations'),
    path('scrape/', views.scrape_books_endpoint, name='scrape_books'),
    path('ask/', views.ask_question, name='ask_question'),
    path('chat-history/', views.get_chat_history, name='get_chat_history'),
]
