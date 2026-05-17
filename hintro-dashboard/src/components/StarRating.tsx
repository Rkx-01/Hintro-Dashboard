import React, { useState } from 'react';
import { Star } from 'lucide-react';
import './StarRating.css';

interface StarRatingProps {
  value: number;
  onChange: (value: number) => void;
  readonly?: boolean;
}

export const StarRating: React.FC<StarRatingProps> = ({ value, onChange, readonly = false }) => {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const displayValue = hoverValue !== null ? hoverValue : value;

  return (
    <div className={`star-rating ${readonly ? 'readonly' : ''}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={32}
          className={`star-icon ${star <= displayValue ? 'filled' : ''}`}
          fill={star <= displayValue ? 'var(--color-star-filled)' : 'none'}
          color={star <= displayValue ? 'var(--color-star-filled)' : 'var(--color-star-empty)'}
          onMouseEnter={() => !readonly && setHoverValue(star)}
          onMouseLeave={() => !readonly && setHoverValue(null)}
          onClick={() => !readonly && onChange(star)}
        />
      ))}
    </div>
  );
};
