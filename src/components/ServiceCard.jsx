import { ChevronRight } from 'lucide-react';

export default function ServiceCard({ icon, title, description, image, onLearnMore }) {
  return (
    <article className="card group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <button className="btn-primary text-sm px-4 py-2 flex items-center gap-2">
            Learn More <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-navy mb-3">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">{description}</p>
        <button onClick={onLearnMore} className="text-sky font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-colors">
          Learn More <ChevronRight size={16} />
        </button>
      </div>
    </article>
  );
}
