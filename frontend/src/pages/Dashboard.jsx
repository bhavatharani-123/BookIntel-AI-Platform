import { useState, useEffect } from 'react';
import { getBooks, scrapeBooks } from '../api';
import BookCard from '../components/BookCard';

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scraping, setScraping] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [toast, setToast] = useState('');
  const booksPerPage = 12;

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await getBooks();
      setBooks(res.data);
    } catch (error) {
      console.error('Error fetching books:', error);
      setToast('Network Error loading books. Ensure server is active.');
      setTimeout(() => setToast(''), 4000);
    } finally {
      setLoading(false);
    }
  };

  const handleScrape = async () => {
    try {
      setScraping(true);
      const res = await scrapeBooks();
      await fetchBooks();
      setToast(`Success! ${res?.data?.count || 'New'} books scraped successfully.`);
      setTimeout(() => setToast(''), 4000);
    } catch (error) {
      console.error('Error scraping books:', error);
      setToast('Error occurred during scraping. Please verify server status.');
      setTimeout(() => setToast(''), 4000);
    } finally {
      setScraping(false);
    }
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (book.author && book.author.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesGenre = genreFilter ? book.genre === genreFilter : true;
    return matchesSearch && matchesGenre;
  });

  const uniqueGenres = [...new Set(books.map(b => b.genre).filter(Boolean))];
  const aiAnalyzedCount = books.filter(b => b.ai_processed).length;

  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  return (
    <div className="pt-16 min-h-screen bg-gray-50 relative">
      {/* Dynamic Toast Feedback */}
      {toast && (
        <div className={`fixed top-24 right-8 px-6 py-4 rounded-xl shadow-2xl font-bold flex items-center z-50 animate-fade-in-up text-white ${toast.includes('Error') ? 'bg-red-500' : 'bg-emerald-500'}`}>
           <span className="mr-3">{toast.includes('Error') ? '⚠️' : '✅'}</span> {toast}
        </div>
      )}

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 py-16 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 animate-fade-in-up">📚 BookIntel</h1>
        <p className="text-lg md:text-xl font-light opacity-90 max-w-2xl mx-auto mb-8 animate-fade-in-up">
          AI-Powered Book Intelligence Platform
        </p>
        
        {/* Stats Section */}
        <div className="flex flex-wrap justify-center gap-6 animate-fade-in-up delay-100 px-4">
          <div className="bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl p-5 min-w-[140px] shadow-lg">
            <div className="text-4xl font-black mb-1">{books.length}</div>
            <div className="text-xs font-bold opacity-80 uppercase tracking-widest">Total Books</div>
          </div>
          <div className="bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl p-5 min-w-[140px] shadow-lg">
            <div className="text-4xl font-black mb-1">{uniqueGenres.length}</div>
            <div className="text-xs font-bold opacity-80 uppercase tracking-widest">Genres</div>
          </div>
          <div className="bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl p-5 min-w-[140px] shadow-lg">
            <div className="text-4xl font-black mb-1 text-purple-300">{aiAnalyzedCount}</div>
            <div className="text-xs font-bold opacity-80 uppercase tracking-widest text-purple-200">AI Analyzed</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Tech Stack Banner */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-10 flex flex-wrap items-center justify-center gap-4 animate-fade-in-up w-max mx-auto shadow-md">
          <span className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">Core Tech</span>
          <span className="px-3 py-1.5 bg-green-50 text-green-700 border border-green-200 rounded-lg text-xs font-bold shadow-sm">Django REST</span>
          <span className="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-xs font-bold shadow-sm">React + Vite</span>
          <span className="px-3 py-1.5 bg-cyan-50 text-cyan-700 border border-cyan-200 rounded-lg text-xs font-bold shadow-sm">TailwindCSS</span>
          <span className="px-3 py-1.5 bg-orange-50 text-orange-700 border border-orange-200 rounded-lg text-xs font-bold shadow-sm">ChromaDB</span>
          <span className="px-3 py-1.5 bg-gray-900 border border-gray-700 text-white rounded-lg text-xs font-bold shadow-sm flex items-center"><span className="text-yellow-400 mr-1.5">⚡</span> AI Engine Evaluator</span>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex gap-4 flex-grow">
            <input 
              type="text" 
              placeholder="Search by title or author..." 
              className="w-full md:w-96 px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:ring-4 focus:ring-blue-50 focus:border-primary outline-none transition-all placeholder-gray-400"
              value={searchTerm}
              onChange={(e) => {setSearchTerm(e.target.value); setCurrentPage(1);}}
            />
            <select 
              className="w-full md:w-56 px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl font-medium focus:ring-4 focus:ring-blue-50 focus:border-primary outline-none transition-all text-gray-700"
              value={genreFilter}
              onChange={(e) => {setGenreFilter(e.target.value); setCurrentPage(1);}}
            >
              <option value="">All Genres</option>
              {uniqueGenres.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <button 
             onClick={handleScrape} 
             disabled={scraping}
             className="bg-gray-900 hover:bg-black text-white font-bold py-3 px-8 rounded-xl shadow-md transition-all flex items-center justify-center whitespace-nowrap"
          >
             {scraping ? (
               <><span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></span> Extracting Info...</>
             ) : (
               <><span className="mr-2 text-xl">⚡</span> Scrape Books</>
             )}
          </button>
        </div>

        {/* Book Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl h-80 shadow-sm border border-gray-100 animate-pulse flex flex-col">
                 <div className="h-40 bg-gray-200 rounded-t-xl"></div>
                 <div className="p-5 flex-1 flex flex-col gap-4">
                   <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                   <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                   <div className="h-8 bg-gray-200 rounded mt-auto"></div>
                 </div>
              </div>
            ))}
          </div>
        ) : currentBooks.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {currentBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-12 gap-5">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-5 py-2.5 bg-white border border-gray-200 rounded-xl shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-bold text-gray-700 transition-colors"
                >
                  Previous
                </button>
                <div className="px-5 py-2.5 bg-gray-100 rounded-xl text-gray-700 font-bold border border-gray-200">
                  Page {currentPage} of {totalPages}
                </div>
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-5 py-2.5 bg-white border border-gray-200 rounded-xl shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-bold text-gray-700 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
            <div className="text-7xl mb-5 opacity-30 select-none">📚</div>
            <h3 className="text-2xl font-black text-gray-900 mb-3">No books located</h3>
            <p className="text-gray-500 font-medium max-w-md">The library appears empty. Click the "Scrape Books" button above to populate the local database!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
