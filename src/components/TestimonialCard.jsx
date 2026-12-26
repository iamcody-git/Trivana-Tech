import { Star } from 'lucide-react';

const renderStars = (rating) => (
  <div className="flex gap-1 text-yellow-400 text-xs">
    {[...Array(5)].map((_, i) => (
      <Star key={i} size={14} fill={i < rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.5} />
    ))}
  </div>
);

export default function TestimonialCard({ name, designation, company, rating, review, image }) {
  return (
    <article className="card p-6">
      <div className="flex items-center gap-4 mb-6">
        {image && (
          <img
            src={image}
            alt={name}
            className="w-12 h-12 rounded-full object-cover"
            loading="lazy"
          />
        )}
        <div>
          <h4 className="font-bold text-navy text-sm">{name}</h4>
          {(designation || company) && (
            <p className="text-gray-500 text-xs">{[designation, company].filter(Boolean).join(', ')}</p>
          )}
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
        "{review}"
      </p>
      <div className="flex items-center gap-1">
        {renderStars(rating)}
        <span className="ml-2 text-xs text-gray-400">{rating} / 5</span>
      </div>
    </article>
  );
}
