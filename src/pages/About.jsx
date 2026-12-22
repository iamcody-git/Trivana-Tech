import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Lightbulb, Users, Building2, Mail, Phone, MapPin } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TeamCard from '../components/TeamCard';
import CTASection from '../components/CTASection';
import { team } from '../data';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col text-navy">
      <Header />
      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-navy py-16 lg:py-24 text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Learn more about Trivana Tech, our mission, and the team behind our technology solutions.
            </p>
          </div>
        </section>

        {/* About Our Company */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-sky/10 rounded-2xl" />
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297a?q=80&w=1000&auto=format&fit=crop"
                  alt="Team collaboration"
                  className="relative rounded-2xl shadow-xl border-4 border-white"
                  loading="lazy"
                />
              </div>
              <div className="space-y-8">
                <h2 className="text-3xl font-bold text-navy">About Our Company</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Trivana Tech is a professional IT solutions company dedicated to helping businesses
                  and individuals thrive in the digital age. We combine technical expertise with a
                  customer-first approach to deliver reliable, innovative technology services.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg mb-6">
                  From IT support and web development to network infrastructure and cloud computing,
                  we provide end-to-end technology solutions that drive efficiency and growth.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-sky mt-0.5 shrink-0" />
                    <span className="text-gray-600">Serving businesses across all industries</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-sky mt-0.5 shrink-0" />
                    <span className="text-gray-600">Modern, future-ready technology solutions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-sky mt-0.5 shrink-0" />
                    <span className="text-gray-600">Dedicated team of certified professionals</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Mission and Vision */}
        <section className="py-16 lg:py-24 bg-light">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="section-title">Mission &amp; Vision</h2>
              <p className="section-subtitle">
                The principles that guide everything we do at Trivana Tech.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="card p-8">
                <div className="w-14 h-14 bg-sky/10 rounded-2xl flex items-center justify-center mb-6 text-sky">
                  <Lightbulb size={28} />
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed italic text-lg">
                  "To provide reliable, innovative and accessible technology solutions that help
                  businesses operate efficiently and grow."
                </p>
              </div>
              <div className="card p-8">
                <div className="w-14 h-14 bg-navy rounded-2xl flex items-center justify-center mb-6 text-white">
                  <Globe size={28} />
                </div>
                <h3 className="text-2xl font-bold text-navy mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed italic text-lg">
                  "To become a trusted technology partner by delivering quality IT services and
                  modern digital solutions."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h2 className="section-title">Our Team</h2>
              <p className="section-subtitle">
                Meet the professionals powering Trivana Tech.
                <span className="block mt-2 text-sm text-gray-500 font-medium">
                  Placeholder profiles until actual team details are provided.
                </span>
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <TeamCard key={member.id} {...member} />
              ))}
            </div>
          </div>
        </section>

        {/* Our Workplace */}
        <section className="py-16 lg:py-24 bg-light">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-12">
              <h2 className="section-title">Our Workplace</h2>
              <p className="section-subtitle">
                A look inside Trivana Tech — where collaboration meets innovation.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297a?q=80&w=600&auto=format&fit=crop"
                  alt="Office environment"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600&auto=format&fit=crop"
                  alt="Employees working"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=600&auto=format&fit=crop"
                  alt="Meeting environment"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <CTASection
          title="Ready to Work With Us?"
          description="Partner with Trivana Tech for reliable, innovative technology solutions that help your business grow."
          buttonText="Get a Quote"
          buttonHref="/contact"
        />
      </main>
      <Footer />
    </div>
  );
}
