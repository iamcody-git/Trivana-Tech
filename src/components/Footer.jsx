import { Link as RouterLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, X, ExternalLink, Link as LucideLink } from 'lucide-react';
import logo from '../assets/logo/trivana-tech-logo.svg';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Contact Us', path: '/contact' },
];

const serviceLinks = [
  { name: 'IT Support', path: '/services' },
  { name: 'Website Design & Development', path: '/services' },
  { name: 'Network Solutions', path: '/services' },
  { name: 'Cloud Computing', path: '/services' },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="Trivana Tech Logo" className="h-8 w-auto" />
              <span className="font-poppins font-bold text-lg text-white tracking-tight">
                Trivana Tech
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Professional IT solutions for businesses and individuals. From reliable IT support to
              modern web development, network infrastructure and cloud solutions.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-sky uppercase tracking-wider mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <RouterLink
                    to={link.path}
                    className="text-gray-400 text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </RouterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-sky uppercase tracking-wider mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <RouterLink
                    to={link.path}
                    className="text-gray-400 text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </RouterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-sky uppercase tracking-wider mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Mail size={16} className="mt-0.5" />
                <div>
                  <p className="text-sm">info@trivanatech.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Phone size={16} className="mt-0.5" />
                <div>
                  <p className="text-sm">+1 (555) 123-4567</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={16} className="mt-0.5" />
                <div>
                  <p className="text-sm">123 Tech Avenue, Suite 400<br />
                  Innovation City, IC 12345</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Clock size={16} className="mt-0.5" />
                <div>
                  <p className="text-sm">Mon - Fri: 9:00 AM - 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Trivana Tech. All rights reserved.
          </p>
          <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                <X size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <ExternalLink size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Website">
                <LucideLink size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
        </div>
      </div>
    </footer>
  );
}
