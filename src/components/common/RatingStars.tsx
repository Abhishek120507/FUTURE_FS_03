import { Star } from 'lucide-react';

export default function RatingStars({ rating, size = 14 }: { rating: number; size?: number }) {
  const rounded = Math.round(rating * 2) / 2;
  return (
    <div className="flex items-center gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
      <div className="flex" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => {
          const filled = n <= rounded;
          const half = !filled && n - 0.5 === rounded;
          return (
            <Star
              key={n}
              size={size}
              className={filled || half ? 'fill-gold text-gold' : 'fill-transparent text-coffee-light/50'}
              strokeWidth={1.75}
            />
          );
        })}
      </div>
      <span className="text-xs font-semibold text-espresso/70">{rating.toFixed(1)}</span>
    </div>
  );
}
