import { useState } from 'react';
import { Star } from 'lucide-react';

const EMOJIS = ['😡', '😕', '😐', '😊', '😍'];

export default function StarRating({ value = 0, onChange, size = 20, showEmoji = false, readonly = false }) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          disabled={readonly}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => !readonly && setHover(star)}
          onMouseLeave={() => !readonly && setHover(0)}
          className={`transition-transform ${!readonly ? 'hover:scale-125 cursor-pointer' : 'cursor-default'}`}
        >
          <Star
            size={size}
            className={star <= (hover || value) ? 'star-filled' : 'star-empty'}
            fill={star <= (hover || value) ? '#fbbf24' : 'none'}
          />
        </button>
      ))}
      {showEmoji && (hover || value) > 0 && (
        <span className="ml-2 text-xl transition-all">
          {EMOJIS[(hover || value) - 1]}
        </span>
      )}
    </div>
  );
}
