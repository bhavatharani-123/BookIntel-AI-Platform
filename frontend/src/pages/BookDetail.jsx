import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBook, getRecommendations } from '../api';
import StarRating from '../components/StarRating';
import BookCard from '../components/BookCard';

const getEmoji = (sentiment) => {
  if (!sentiment) return '😐';
  const s = sentiment.toLowerCase();
  if (s === 'positive') return '😊';
  if (s === 'negative') return '😟';
  return '😐';
};

const BookDetail = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const bookRes = await getBook(id);
        setBook(bookRes.data);
        const recRes = await getRecommendations(id);
        setRecs(recRes.data);
      } catch (error) {
        console.error("Error fetching book details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handlePurchase = (e) => {
    e.preventDefault();
    const basket = JSON.parse(localStorage.getItem('bookintel_basket') || '[]');
    if (!basket.some(item => item.id === book.id)) {
      basket.push({id: book.id, title: book.title, price: book.price});
      localStorage.setItem('bookintel_basket', JSON.stringify(basket));
    }
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16 text-center min-h-[60vh] flex flex-col justify-center items-center">
        <div className="w-16 h-16 border-4 border-gray-200 border-t-primary rounded-full animate-spin mb-4 shadow-sm"></div>
        <p className="text-gray-500 font-medium">Fetching Book Intelligence...</p>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-7xl mx-auto px-4 mt-32 text-center">
        <div className="bg-red-50 text-red-700 p-8 rounded-2xl max-w-lg mx-auto border border-red-200 shadow-sm animate-fade-in-up">
           <div className="text-5xl mb-4">🚫</div>
           <h2 className="text-3xl font-extrabold mb-3">Book Not Found</h2>
           <p className="text-red-600 mb-6 font-medium">The requested book could not be loaded or does not exist.</p>
           <Link to="/" className="inline-block bg-primary text-white font-bold py-3 px-8 rounded-xl hover:bg-blue-700 shadow-md transition-all">Go back Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16 relative">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-24 right-8 bg-green-500 text-white font-bold px-6 py-3 rounded-lg shadow-xl animate-fade-in-up flex items-center z-50">
           <span className="mr-2">✅</span> Added to basket successfully!
        </div>
      )}

      <nav className="flex items-center text-gray-500 text-sm font-bold mb-8 animate-fade-in-up">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="mx-3 text-gray-300">/</span>
        <Link to="/" className="hover:text-primary transition-colors">Books</Link>
        <span className="mx-3 text-gray-300">/</span>
        <span className="text-gray-900 truncate max-w-xs">{book.title}</span>
      </nav>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3 xl:w-1/4">
          <div className="md:sticky md:top-24 bg-white rounded-2xl shadow border border-gray-100 p-6 flex flex-col items-center text-center animate-fade-in-up">
            <div className="w-full aspect-[2/3] bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg flex items-center justify-center mb-6">
              <span className="text-8xl font-black text-white opacity-30 select-none uppercase tracking-tighter">{book.title.charAt(0)}</span>
            </div>
            
            <h1 className="text-2xl font-black text-gray-900 mb-2 leading-tight">{book.title}</h1>
            <p className="text-md font-medium text-gray-500 mb-5">{book.author || 'Unknown Author'}</p>
            
            {book.price && <div className="text-3xl font-black text-gray-900 mb-5">£{book.price}</div>}
            
            <div className="mb-6 flex justify-center w-full bg-gray-50 py-3 rounded-xl border border-gray-200">
               <StarRating rating={book.rating} />
            </div>
            
            {/* Functional Add to Basket */}
            <button 
              onClick={handlePurchase}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-md hover:shadow-xl transition-all mb-3 flex items-center justify-center cursor-pointer"
            >
              <span className="mr-2">🛒</span> Add to Basket
            </button>

            <a 
              href={book.book_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3.5 px-6 rounded-xl transition-all border border-gray-200 block"
            >
              Open Book Store ↗
            </a>
          </div>
        </div>

        <div className="md:w-2/3 xl:w-3/4">
          <div className="mb-10 animate-fade-in-up">
             <h2 className="text-2xl font-black text-gray-900 mb-5 flex items-center tracking-tight">
               <span className="text-3xl mr-3 text-purple-600">✨</span> AI Insights
             </h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                
                <div className="col-span-1 sm:col-span-2 lg:col-span-2 bg-blue-50/80 border border-blue-100 p-6 rounded-2xl shadow-sm">
                   <h3 className="text-blue-800 font-bold uppercase tracking-widest text-xs mb-3 flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span> Book Summary</h3>
                   <p className="text-blue-900 leading-relaxed font-medium">
                     {book.summary ? book.summary : "Running in Demo AI Mode (Fallback Enabled)."}
                   </p>
                </div>

                <div className="bg-purple-50/80 border border-purple-100 p-5 rounded-2xl shadow-sm flex flex-col justify-center items-center text-center">
                   <h3 className="text-purple-800 font-bold uppercase tracking-widest text-xs mb-2">AI Genre</h3>
                   <p className="text-purple-900 text-xl font-black">{book.ai_genre || book.genre || "Unknown"}</p>
                </div>

                <div className="bg-green-50/80 border border-green-100 p-5 rounded-2xl shadow-sm flex flex-col justify-center items-center text-center">
                   <h3 className="text-green-800 font-bold uppercase tracking-widest text-xs mb-2">Sentiment</h3>
                   <div className="flex items-center gap-2">
                       <span className="text-2xl">{getEmoji(book.sentiment)}</span>
                       <span className="text-green-900 text-xl font-black truncate">{book.sentiment || "Neutral"}</span>
                   </div>
                </div>

             </div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm mb-10 animate-fade-in-up delay-100">
            <h3 className="text-gray-900 font-bold uppercase tracking-widest text-sm mb-4 border-b border-gray-100 pb-3">Raw Description</h3>
            <p className="text-gray-600 leading-relaxed font-medium">{book.description || "No description available for this title."}</p>
          </div>

          {recs && recs.length > 0 && (
            <div className="animate-fade-in-up delay-200">
              <h2 className="text-2xl font-black text-gray-900 mb-5 flex items-center tracking-tight">
                <span className="text-3xl mr-3 text-orange-500">🔮</span> Recommendations
              </h2>
              <div className="flex gap-6 overflow-x-auto pb-8 pt-2 px-1 snap-x">
                {recs.map(rec => (
                  <div key={rec.id} className="min-w-[280px] w-[280px] snap-start flex-shrink-0">
                    <BookCard book={rec} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default BookDetail;
