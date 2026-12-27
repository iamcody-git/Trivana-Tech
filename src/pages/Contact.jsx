import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, X, ExternalLink, Link as LucideLink } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const serviceOptions = [
  { value: 'it-support', label: 'IT Support' },
  { value: 'website-development', label: 'Website Design and Development' },
  { value: 'network-solutions', label: 'Network Solutions' },
  { value: 'cloud-computing', label: 'Cloud Computing' },
  { value: 'other', label: 'Other' },
];

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: 'info@trivanatech.com',
    href: 'mailto:info@trivanatech.com',
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+977 9818391178',
    href: 'tel:+01965869',
  },
  {
    icon: MapPin,
    title: 'Office Address',
    value: 'Ghhatekulo-30, Dillibazar, Kathmandu city, Nepal',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    value: 'Mon - Fri: 9:00 AM - 6:00 PM',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'idle' | 'submitting' | 'success' | 'error'
  const [submissionError, setSubmissionError] = useState('');

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => /^\+?[\d\s\-\(\)]{10,}$/.test(phone);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email address is required';
    else if (!validateEmail(formData.email)) newErrors.email = 'Please enter a valid email address';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!validatePhone(formData.phone)) newErrors.phone = 'Please enter a valid phone number';
    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setSubmissionError('');
    try {
      const response = await fetch('https://formsubmit.co/ajax/prashantadk.work@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: serviceOptions.find((option) => option.value === formData.service)?.label,
          message: formData.message,
          _subject: `New contact enquiry from ${formData.name}`,
        }),
      });
      const responseText = await response.text();
      let result;
      try {
        result = JSON.parse(responseText);
      } catch {
        result = null;
      }

      if (!response.ok || !result || (result.success !== true && result.success !== 'true')) {
        throw new Error(
          result?.message || `The email service could not process the request (HTTP ${response.status}).`,
        );
      }

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : 'Could not connect to the email service. Please try again.',
      );
      setStatus('error');
    }
  };

  const renderError = (field) => (
    errors[field] && (
      <p className="text-red-500 text-sm mt-1">{errors[field]}</p>
    )
  );

  return (
    <div className="min-h-screen flex flex-col text-navy">
      <Header />
      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-navy py-16 lg:py-24 text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Have a project in mind? Get in touch with our team today.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-navy mb-4">Get in Touch</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Reach out to Trivana Tech for any technology inquiry. We'd love to hear from you.
              </p>
              <div className="space-y-6">
                {contactInfo.map((info, idx) => {
                  const Icon = info.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-sky/10 rounded-lg flex items-center justify-center text-sky shrink-0">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-navy text-sm">{info.title}</h4>
                        {info.href ? (
                          <a href={info.href} className="text-gray-600 hover:text-sky transition-colors">
                            {info.value}
                          </a>
                        ) : (
                          <span className="text-gray-600">{info.value}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-sky hover:text-white transition-colors">
                  <X size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-sky hover:text-white transition-colors">
                  <ExternalLink size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-sky hover:text-white transition-colors">
                  <LucideLink size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-sky hover:text-white transition-colors">
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="card p-8 lg:p-12">
              <h2 className="text-2xl font-bold text-navy mb-6">Send Us a Message</h2>
              {status === 'success' && (
                <div className="bg-green-50 border border-green-100 rounded-xl p-6 mb-6">
                  <h3 className="font-bold text-green-800 mb-2">Thank you!</h3>
                  <p className="text-green-700 text-sm">
                    Your enquiry has been submitted successfully. Our team will get back to you soon.
                  </p>
                </div>
              )}
              {status === 'error' && (
                <div className="bg-red-50 border border-red-100 rounded-xl p-6 mb-6">
                  <h3 className="font-bold text-red-800 mb-2">Submission failed</h3>
                  <p className="text-red-700 text-sm">
                    {submissionError || 'The email service did not confirm receipt. Please try again.'}
                    {' '}If this is the first submission, check the recipient inbox (and spam folder) for a FormSubmit activation email.
                  </p>
                </div>
              )}
              {(status === 'success' || status === 'error') && (
                <button
                  onClick={() => setStatus(null)}
                  className="text-sm text-sky hover:underline font-medium"
                >
                  Submit another enquiry
                </button>
              )}
              {status === null && (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky focus:outline-none transition-all"
                      placeholder="Sahil Aalam"
                    />
                    {renderError('name')}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky focus:outline-none transition-all"
                      placeholder="shailceo@mail.com"
                    />
                    {renderError('email')}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky focus:outline-none transition-all"
                      placeholder="+977 980000000"
                    />
                    {renderError('phone')}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">
                      Select Service <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky focus:outline-none transition-all"
                    >
                      <option value="">Choose a service</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {renderError('service')}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky focus:outline-none transition-all"
                      placeholder="Tell us about your project..."
                    />
                    {renderError('message')}
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary w-full"
                  >
                    {status === 'submitting' ? 'Submitting...' : 'Submit Enquiry'}
                    <Send size={20} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
