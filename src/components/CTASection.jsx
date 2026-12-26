import { Link } from 'react-router-dom';
import { Rocket } from 'lucide-react';
import cubesImage from '../assets/cubes.jpg';

export default function CTASection({ title, description, buttonText, buttonHref }) {
  return (
    <section className="bg-navy py-16 lg:py-24 overflow-hidden relative">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <img src={cubesImage} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-balance">
              {title}
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg">
              {description}
            </p>
            <Link to={buttonHref} className="btn-primary flex items-center justify-center gap-2">
              {buttonText} <Rocket size={20} />
            </Link>
          </div>
          <div className="flex justify-center">
            <div className="relative w-48 h-48 rounded-full border-4 border-sky/20 flex items-center justify-center">
              <div className="absolute inset-1 rounded-full bg-navy" />
              <Rocket className="w-20 h-20 text-sky" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
