const StarRating = ({ rating }) => {
  const numRating = parseFloat(rating) || 0;
  const starsArray = [...Array(5)].map((_, i) => i < Math.floor(numRating));
  
  return (
    <div className="flex items-center">
      <div className="flex text-yellow-400">
        {starsArray.map((isFilled, idx) => (
          <span key={idx} className="text-lg">
            {isFilled ? '★' : '☆'}
          </span>
        ))}
      </div>
      <span className="ml-2 text-sm text-gray-500">{numRating.toFixed(1)}</span>
    </div>
  );
};

export default StarRating;
