import { Link } from 'react-router-dom';
import { ChevronRight, Monitor, Code2, Wifi, Cloud, ArrowRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { services } from '../data';

const serviceIcons = {
  'it-support': Monitor,
  'website-development': Code2,
  'network-solutions': Wifi,
  'cloud-computing': Cloud,
};

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col text-navy">
      <Header />
      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-navy py-16 lg:py-24 text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Comprehensive technology solutions designed to help your business grow.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
          {services.map((service) => {
            const Icon = serviceIcons[service.id];
            return (
              <section key={service.id} className="mb-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[400px] object-cover rounded-3xl shadow-xl border border-gray-100"
                      loading="lazy"
                    />
                    <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-sky rounded-full flex items-center justify-center shadow-lg">
                      <Icon size={24} className="text-white" />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky/10 text-sky text-sm font-semibold uppercase tracking-wider">
                        {service.id.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ')}
                      </span>
                    </div>
                    <h2 className="text-3xl font-bold text-navy mb-4">{service.title}</h2>
                    <p className="text-gray-600 leading-relaxed text-lg mb-6">
                      {service.description}
                    </p>
                    <div className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <div key={feature} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-sky/10 rounded-full flex items-center justify-center shrink-0 text-sky text-xs font-bold mt-0.5">
                            <ArrowRight size={10} />
                          </div>
                          <span className="text-gray-600 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
                      Request a Quote <ChevronRight size={20} />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* CTA Section */}
        <section className="bg-navy py-16 lg:py-24 overflow-hidden relative">
          <div className="absolute inset-0 opacity-10" aria-hidden="true">
            <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
          </div>
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Have a Project in Mind?
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                Discuss your technology needs with our team and get a customized solution for your business.
              </p>
              <Link to="/contact" className="btn-primary">
                Discuss Your Project
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
