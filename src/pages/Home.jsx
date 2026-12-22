import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Check, Monitor, Layers, Cloud, ShieldCheck, Handshake } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import CTASection from '../components/CTASection';
import { services, testimonials } from '../data';

const whyChoose = [
  {
    icon: Monitor,
    title: 'Reliable Technical Support',
    description: '24/7 monitoring and rapid response to keep your systems running smoothly.',
  },
  {
    icon: Layers,
    title: 'Customer-Focused Solutions',
    description: 'Every solution is tailored to your unique business needs and goals.',
  },
  {
    icon: ShieldCheck,
    title: 'Skilled Technical Professionals',
    description: 'Certified experts with years of experience across all major technologies.',
  },
  {
    icon: Cloud,
    title: 'Innovative Technology',
    description: 'We use the latest tools and platforms to deliver modern, scalable solutions.',
  },
  {
    icon: Handshake,
    title: 'Cost-Effective Services',
    description: 'Enterprise-grade IT solutions at prices small and mid-sized businesses can afford.',
  },
  {
    icon: ShieldCheck,
    title: 'Long-Term Technical Partnership',
    description: 'We grow with you, supporting your technology as your business evolves.',
  },
];

const howWeWork = [
  {
    step: 1,
    title: 'Understand Your Requirements',
    description: 'We listen to your challenges and goals to define the right solution.',
  },
  {
    step: 2,
    title: 'Plan the Right Solution',
    description: 'Our experts design a tailored technology plan for your business.',
  },
  {
    step: 3,
    title: 'Develop and Implement',
    description: 'We build, deploy, and integrate your solution with minimal disruption.',
  },
  {
    step: 4,
    title: 'Support and Maintain',
    description: 'Ongoing support and maintenance to keep everything running at peak performance.',
  },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col text-navy">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-navy/5" />
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky/10 text-sky text-sm font-semibold">
                  Trivana Tech &nbsp;•&nbsp; IT Solutions
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
                  Empowering Businesses Through Smarter Technology.
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8 max-w-lg">
                  From reliable IT support to modern web development, network infrastructure and cloud solutions,
                  Trivana Tech helps businesses grow through technology.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/services" className="btn-primary">
                    Explore Our Services
                  </Link>
                  <button className="btn-outline flex items-center justify-center gap-2">
                    <Play size={20} /> Contact Us
                  </button>
                </div>
              </div>
              <div className="relative">
                <div className="relative h-64 lg:h-80 rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop"
                    alt="Technology workspace"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-sky rounded-full blur-3xl opacity-50" />
                </div>
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white rounded-2xl shadow-lg flex items-center justify-center border border-gray-100">
                  <div className="w-8 h-8 bg-sky rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Services Section */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="section-title">Our Services</h2>
              <p className="section-subtitle">
                Comprehensive technology solutions designed for your business needs.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <ServiceCard
                  key={service.id}
                  title={service.title}
                  description={service.description}
                  image={service.image}
                  onLearnMore={() => {}}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Trivana Tech */}
        <section className="py-16 lg:py-24 bg-light">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="section-title">Why Choose Trivana Tech?</h2>
              <p className="section-subtitle">
                The reasons businesses trust us with their technology.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {whyChoose.map((item, idx) => (
                <div key={item.title} className="card p-6 text-center">
                  <div className="w-12 h-12 bg-sky/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-sky">
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How We Work */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="section-title">How We Work</h2>
              <p className="section-subtitle">
                A simple, proven process to deliver results for your business.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {howWeWork.map((step, idx) => (
                <div key={step.step} className="relative z-10">
                  <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center text-white font-bold text-lg mx-auto mb-6 relative z-10">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-3 text-center">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed text-center">{step.description}</p>
                  {idx < howWeWork.length - 1 && (
                    <div className="absolute -top-14 left-1/2 w-1 h-12 bg-gray-200" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Customer Testimonials */}
        <section className="py-16 lg:py-24 bg-light">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="section-title">Customer Testimonials</h2>
              <p className="section-subtitle">
                What our clients say about working with Trivana Tech.
                <span className="block mt-2 text-sm text-gray-500 font-medium">
                  Placeholder testimonials until real customer reviews are provided.
                </span>
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <TestimonialCard key={t.id} {...t} />
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <CTASection
          title="Ready to Transform Your Business with Technology?"
          description="Get in touch with our team today to discuss your IT needs and discover how we can help your business grow."
          buttonText="Get in Touch"
          buttonHref="/contact"
        />
      </main>
      <Footer />
    </div>
  );
}
