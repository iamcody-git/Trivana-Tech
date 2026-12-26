import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Check, Monitor, Layers, Cloud, ShieldCheck, Handshake } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import CTASection from '../components/CTASection';
import { services } from '../data';

const reviewStorageKey = 'trivana-tech-customer-reviews';
const emptyReview = {
  name: '',
  designation: '',
  company: '',
  rating: '5',
  review: '',
};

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
  const [customerReviews, setCustomerReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState(emptyReview);
  const [reviewStatus, setReviewStatus] = useState('');
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    try {
      const savedReviews = window.localStorage.getItem(reviewStorageKey);
      if (savedReviews) {
        const parsedReviews = JSON.parse(savedReviews);
        if (!Array.isArray(parsedReviews)) {
          throw new Error('Saved reviews must be an array.');
        }
        setCustomerReviews(parsedReviews);
      }
    } catch (error) {
      console.error('Unable to load customer reviews from this browser.', error);
      setReviewStatus('Saved reviews could not be loaded from this browser.');
    }
  }, []);

  const handleReviewChange = (event) => {
    const { name, value } = event.target;
    setReviewForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleReviewSubmit = (event) => {
    event.preventDefault();
    const newReview = {
      ...reviewForm,
      name: reviewForm.name.trim(),
      designation: reviewForm.designation.trim(),
      company: reviewForm.company.trim(),
      rating: Number(reviewForm.rating),
      review: reviewForm.review.trim(),
      id: Date.now(),
    };
    const updatedReviews = [newReview, ...customerReviews];

    try {
      window.localStorage.setItem(reviewStorageKey, JSON.stringify(updatedReviews));
      setCustomerReviews(updatedReviews);
      setReviewForm(emptyReview);
      setReviewStatus('Thank you! Your review has been added.');
    } catch (error) {
      console.error('Unable to save customer review in this browser.', error);
      setReviewStatus('Your review could not be saved. Check your browser storage and try again.');
    }
  };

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
                  <Link to="/contact" className="btn-outline flex items-center justify-center gap-2">
                    <Play size={20} /> Contact Us
                  </Link>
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
                Share your experience working with Trivana Tech.
              </p>
            </div>
            <div className="text-center mb-8">
              <button
                type="button"
                className="btn-primary"
                aria-expanded={isReviewFormOpen}
                aria-controls="review-submission-form"
                onClick={() => setIsReviewFormOpen((isOpen) => !isOpen)}
              >
                {isReviewFormOpen ? 'Cancel Review' : 'Give a Review'}
              </button>
            </div>
            <form
              id="review-submission-form"
              hidden={!isReviewFormOpen}
              onSubmit={handleReviewSubmit}
              className="card max-w-2xl mx-auto p-6 lg:p-8 mb-12 space-y-5"
            >
              <h3 className="text-2xl font-bold text-navy">Leave a Review</h3>
              <p className="text-sm text-gray-500">
                Reviews are saved in this browser and shown here immediately. They are not shared with other devices.
              </p>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="review-name" className="block text-sm font-medium text-navy mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="review-name"
                    name="name"
                    value={reviewForm.name}
                    onChange={handleReviewChange}
                    required
                    maxLength={80}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="review-rating" className="block text-sm font-medium text-navy mb-1.5">
                    Rating
                  </label>
                  <select
                    id="review-rating"
                    name="rating"
                    value={reviewForm.rating}
                    onChange={handleReviewChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky focus:outline-none"
                  >
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <option key={rating} value={rating}>{rating} / 5</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="review-designation" className="block text-sm font-medium text-navy mb-1.5">
                    Job Title (optional)
                  </label>
                  <input
                    id="review-designation"
                    name="designation"
                    value={reviewForm.designation}
                    onChange={handleReviewChange}
                    maxLength={80}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="review-company" className="block text-sm font-medium text-navy mb-1.5">
                    Company (optional)
                  </label>
                  <input
                    id="review-company"
                    name="company"
                    value={reviewForm.company}
                    onChange={handleReviewChange}
                    maxLength={80}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="review-text" className="block text-sm font-medium text-navy mb-1.5">
                  Your Review
                </label>
                <textarea
                  id="review-text"
                  name="review"
                  value={reviewForm.review}
                  onChange={handleReviewChange}
                  required
                  maxLength={1000}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky focus:outline-none"
                />
              </div>
              <button type="submit" className="btn-primary">
                Submit Review
              </button>
              {reviewStatus && (
                <p role="status" className="text-sm text-gray-600">{reviewStatus}</p>
              )}
            </form>
            {customerReviews.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {customerReviews.map((review) => (
                  <TestimonialCard key={review.id} {...review} />
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-600">No customer reviews yet. Be the first to share your experience.</p>
            )}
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
