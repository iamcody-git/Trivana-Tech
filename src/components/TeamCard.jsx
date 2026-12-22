import { ExternalLink, Mail } from 'lucide-react';

export default function TeamCard({ name, designation, bio, image, imagePosition = 'center', social }) {
  return (
    <article className="card">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          style={{ objectPosition: imagePosition }}
          loading="lazy"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-navy mb-1">{name}</h3>
        <p className="text-sky font-semibold text-sm mb-3">{designation}</p>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">{bio}</p>
        <div className="flex items-center gap-4 text-gray-400 hover:text-gray-600 transition-colors">
          {social.linkedin && (
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm" aria-label="LinkedIn">
              <ExternalLink size={18} />
            </a>
          )}
          {social.email && (
            <a href={`mailto:${social.email}`} className="text-sm" aria-label="Email">
              <Mail size={18} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
