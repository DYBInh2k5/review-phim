import React from 'react';

interface StarRatingProps {
  rating: number; // 0-10
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRate?: (rating: number) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ 
  rating, 
  maxRating = 10, 
  size = 'md',
  interactive = false,
  onRate
}) => {
  const starSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-2xl' : 'text-base';
  const displayRating = Math.round(rating);

  return (
    <div className="flex items-center space-x-1">
      {[...Array(maxRating)].map((_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= displayRating;
        
        return (
          <button
            key={index}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onRate && onRate(starValue)}
            className={`${starSize} transition-colors duration-200 ${
              isFilled ? 'text-yellow-500' : 'text-gray-600'
            } ${interactive ? 'hover:text-yellow-400 cursor-pointer' : 'cursor-default'}`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
};

export default StarRating;