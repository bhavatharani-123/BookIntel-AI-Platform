# BookIntel – AI-Powered Book Intelligence Platform

BookIntel is a sophisticated full-stack application designed to revolutionize book discovery and analysis. By leveraging **Retrieval-Augmented Generation (RAG)** and **Vector Embeddings**, the platform provides intelligent insights, automated summaries, and content-based recommendations.

## 🚀 Features

- **Automated Book Scaping**: Ingests fresh data from popular book sources.
- **AI-Powered Insights**: Automated summarization, genre classification, and sentiment analysis for every book.
- **Intelligent Q&A (RAG)**: Ask questions about any book in the database and get context-aware answers.
- **Smart Recommendations**: Content-based suggestions using semantic similarity (Vector Search).
- **Modern Dashboard**: A premium, responsive interface with real-time status updates and elegant UI components.

## 🛠 Tech Stack

### Backend
- **Framework**: Django REST Framework (DRF)
- **AI/ML**: OpenAI GPT-3.5 API, Sentence-Transformers (Embeddings)
- **Vector Store**: ChromaDB
- **Scraping**: BeautifulSoup4, Requests
- **Database**: SQLite (Configurable for MySQL)

### Frontend
- **Framework**: React.js (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Lucide-React
- **State Management**: React Hooks

---

## 📦 Setup Instructions

### 1. Prerequisites
- Python 3.10+
- Node.js & npm
- OpenAI API Key (or LM Studio for local fallback)

### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### 3. Environment Variables
Create a `.env` file in the `backend/` directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

### 4. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 📸 Screenshots (Optional)
*Add your project screenshots here to showcase the UI.*

## 🛣 API Endpoints Overview
- `GET /api/books/` - List all books.
- `GET /api/books/{id}/` - Detailed book info.
- `POST /api/scrape/` - Trigger new book ingestion.
- `POST /api/ask/` - Content-aware Q&A (RAG).
- `GET /api/books/{id}/recommend/` - Semantic recommendations.

---

## 👨‍💻 Recruitment Note
This project demonstrates proficiency in:
- Full-stack development (Django + React).
- Integration of LLMs and Vector Databases (RAG Pipeline).
- Web scraping and data normalization.
- Professional project structure and documentation.
