import { Link } from 'react-router-dom';
import StarRating from './StarRating';

const getSentimentColor = (sentiment) => {
  if (!sentiment) return 'bg-gray-100 text-gray-800';
  const s = sentiment.toLowerCase();
  if (s === 'positive') return 'bg-green-100 text-green-800';
  if (s === 'negative') return 'bg-red-100 text-red-800';
  return 'bg-yellow-100 text-yellow-800';
};

const getGenreGradient = (genre) => {
  if (!genre) return 'from-blue-400 to-indigo-600';
  const g = genre.toLowerCase();
  if (g.includes('fiction')) return 'from-purple-400 to-purple-700';
  if (g.includes('mystery')) return 'from-gray-500 to-gray-800';
  if (g.includes('romance')) return 'from-pink-400 to-pink-600';
  if (g.includes('poetry')) return 'from-green-400 to-emerald-600';
  if (g.includes('history')) return 'from-orange-400 to-orange-600';
  return 'from-blue-400 to-blue-700';
};

const BookCard = ({ book }) => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 hover:scale-102 transition-all duration-300 overflow-hidden flex flex-col h-full transform">
      <div className={`h-48 bg-gradient-to-br ${getGenreGradient(book.genre)} flex items-center justify-center relative shadow-inner`}>
        <span className="text-6xl font-black text-white opacity-40 uppercase tracking-tighter select-none">{book.title.charAt(0)}</span>
        {book.sentiment && (
          <div className="absolute top-3 right-3 flex items-center">
             <span className={`w-3.5 h-3.5 rounded-full ${book.sentiment.toLowerCase()==='positive'?'bg-green-400':book.sentiment.toLowerCase()==='negative'?'bg-red-400':'bg-yellow-400'} shadow-md border-2 border-white`} title={`Sentiment: ${book.sentiment}`}></span>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow bg-white">
        <h3 className="text-lg font-bold text-gray-900 line-clamp-1 mb-1">{book.title}</h3>
        <p className="text-gray-500 text-sm mb-3 italic">{book.author || 'Unknown Author'}</p>
        
        <div className="flex items-center justify-between mb-4">
          <StarRating rating={book.rating} />
          {book.price !== null && <span className="text-sm font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-lg border border-emerald-200">£{book.price}</span>}
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {book.genre && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-bold rounded-md border border-gray-200">
              {book.genre}
            </span>
          )}
          {book.ai_genre && book.ai_genre !== book.genre && book.ai_genre !== "Unknown" && (
            <span className="px-2 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded-md border border-purple-200">
              ✨ {book.ai_genre}
            </span>
          )}
        </div>
        
        {book.summary ? (
          <p className="text-gray-600 text-sm line-clamp-3 mb-5 flex-grow tracking-wide leading-relaxed">{book.summary}</p>
        ) : (
          <p className="text-gray-400 text-sm italic mb-5 flex-grow flex items-center">
            <span className="mr-2">⏳</span> No AI data yet...
          </p>
        )}
        
        <div className="mt-auto pt-4 border-t border-gray-50">
          <Link 
            to={`/books/${book.id}`}
            className="block w-full text-center py-2.5 bg-primary hover:bg-blue-700 text-white font-bold rounded-lg transition-colors shadow-sm"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
};
export default BookCard;
