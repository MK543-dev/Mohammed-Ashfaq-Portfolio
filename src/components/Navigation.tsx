import { useState, useEffect } from 'react';
import { Menu, X, Home, User, Briefcase, GraduationCap, Award, Users, MessageCircle, FileText } from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { name: 'Home', href: '#hero', icon: Home },
  { name: 'About', href: '#about', icon: User },
  { name: 'Experience', href: '#experience', icon: Briefcase },
  { name: 'Expertise', href: '#expertise', icon: GraduationCap },
  { name: 'Projects', href: '#projects', icon: Users },
  { name: 'Certifications', href: '#certifications', icon: Award },
  { name: 'Education', href: '#education', icon: GraduationCap },
  { name: 'Contact', href: '#contact', icon: MessageCircle },
  { name: 'Resume', href: '/resume/Resume.pdf', icon: FileText },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleSectionScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleSectionScroll);
    return () => window.removeEventListener('scroll', handleSectionScroll);
  }, []);

  return (
    <nav className="fixed top-0 z-50 w-full bg-navy/95 backdrop-blur-sm border-b border-steel-blue/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <a href="#hero" className="text-2xl font-bold text-white hover:text-industrial-blue transition-colors">
            Ashfaq
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  item.href.startsWith('#')
                    ? (activeSection === item.href.substring(1)
                        ? 'text-industrial-blue bg-light-gray/5'
                        : 'text-gray hover:text-industrial-blue')
                    : 'text-gray hover:text-industrial-blue'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-gray hover:text-industrial-blue focus:outline-none focus:ring-2 focus:ring-industrial-blue"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 bg-navy/95 border-t border-steel-blue/10">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium text-gray hover:text-industrial-blue focus:outline-none focus:ring-2 focus:ring-industrial-blue"
              onClick={() => setIsOpen(false)}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}