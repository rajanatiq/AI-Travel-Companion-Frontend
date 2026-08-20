import React, { useState } from 'react';
import { Star } from 'lucide-react';

export function StarRating({ rating = 0, onRate, readonly = false, size = 20 }) {
  const [hover, setHover] = useState(0);

  return (
    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          color={(hover || rating) >= star ? '#FFD700' : 'var(--border-card)'}
          fill={(hover || rating) >= star ? '#FFD700' : 'none'}
          style={{ cursor: readonly ? 'default' : 'pointer', transition: 'all 0.2s' }}
          onMouseEnter={() => !readonly && setHover(star)}
          onMouseLeave={() => !readonly && setHover(0)}
          onClick={() => !readonly && onRate && onRate(star)}
        />
      ))}
    </div>
  );
}
