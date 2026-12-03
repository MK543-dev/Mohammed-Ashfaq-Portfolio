import { ChevronDown, Download, Briefcase, Mail } from 'lucide-react';
import { professionalInfo } from '../data/content';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background - Gradient with industrial theme */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-dark-blue to-navy opacity-95"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-none">
          {professionalInfo.name}
        </h1>

        <div className="text-2xl md:text-3xl font-medium text-industrial-blue mb-4">
          {professionalInfo.title}
        </div>

        <div className="text-xl md:text-2xl text-gray mb-8 max-w-3xl mx-auto">
          {professionalInfo.heroHeadline}
        </div>

        <p className="text-lg text-gray mb-10 max-w-2xl mx-auto">
          {professionalInfo.heroDescription}
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
          <a
            href="#experience"
            className="flex items-center space-x-3 px-8 py-4 bg-industrial-blue text-white font-semibold rounded-lg hover:bg-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Briefcase className="w-5 h-5" />
            <span>Explore My Experience</span>
          </a>

          <a
            href="/resume/Resume.pdf"
            download="Mohammed_Ashfaq_Resume.pdf"
            className="flex items-center space-x-3 px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-navy transition-all duration-300"
          >
            <Download className="w-5 h-5" />
            <span>Download Resume</span>
          </a>

          <a
            href={`mailto:${professionalInfo.email}`}
            className="flex items-center space-x-3 px-8 py-4 bg-white/10 text-white font-semibold rounded-lg hover:bg-white transition-all duration-300 border border-white/20"
          >
            <Mail className="w-5 h-5" />
            <span>Contact Me</span>
          </a>
        </div>

        <div className="flex justify-center">
          <a href="#about" className="p-2 text-gray hover:text-industrial-blue transition-colors" aria-label="Scroll down">
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}