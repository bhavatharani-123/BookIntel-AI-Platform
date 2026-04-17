import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import BookDetail from './pages/BookDetail';
import QAPage from './pages/QAPage';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900 font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/ask" element={<QAPage />} />
          </Routes>
        </main>
        <footer className="w-full bg-white border-t border-gray-200 py-6 text-center mt-12 shadow-inner">
          <p className="text-gray-500 font-medium text-sm">© 2026 BookIntel | AI Powered Platform</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
