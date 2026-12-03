import { ArrowUp } from 'lucide-react';
import { professionalInfo } from '../data/content';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy text-gray border-t border-steel-blue/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Copyright */}
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p className="text-sm text-gray/70">
              &copy; {new Date().getFullYear()} {professionalInfo.name}. All rights reserved.
            </p>
            <p className="text-xs text-gray/50 mt-1">
              Welding & Piping Quality Control Inspector | Jubail, Saudi Arabia
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex items-center space-x-6 mb-4 md:mb-0">
            <a href="#hero" className="text-gray hover:text-industrial-blue transition-colors text-sm">
              Home
            </a>
            <a href="#experience" className="text-gray hover:text-industrial-blue transition-colors text-sm">
              Experience
            </a>
            <a href="#certifications" className="text-gray hover:text-industrial-blue transition-colors text-sm">
              Certifications
            </a>
            <a href="#contact" className="text-gray hover:text-industrial-blue transition-colors text-sm">
              Contact
            </a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-2 bg-industrial-blue/20 hover:bg-industrial-blue rounded-full transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 text-industrial-blue" />
          </button>
        </div>
      </div>
    </footer>
  );
}