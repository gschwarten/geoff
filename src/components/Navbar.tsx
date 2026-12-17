
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Linkedin } from 'lucide-react';

const Navbar: React.FC<{ homeLinkPrefix?: string }> = ({ homeLinkPrefix = '' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href={`${homeLinkPrefix}#`} className="flex items-center gap-3 leading-tight">
          <img
            src="/lovable-uploads/flask-navy.svg"
            alt=""
            aria-hidden="true"
            className="h-10 w-auto"
          />
          <span className="flex flex-col leading-tight">
            <span className="text-xl font-bold">Geoff Schwarten</span>
            <span className="mt-[3px] text-[11px] font-medium uppercase tracking-[0.14em] opacity-60">
              Substance Growth Marketing
            </span>
          </span>
        </a>
        
        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-6 flex flex-col gap-1">
            <span className={`block w-full h-0.5 bg-black transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`block w-full h-0.5 bg-black transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-full h-0.5 bg-black transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </div>
        </button>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          <a href={`${homeLinkPrefix}#work`} className="hover:text-gray-600 transition-colors">Work</a>
          <a href={`${homeLinkPrefix}#play`} className="hover:text-gray-600 transition-colors">Play</a>
          <a href="https://www.linkedin.com/in/geoffschwarten" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 transition-colors flex items-center">
            <Linkedin size={20} />
          </a>
        </nav>
      </div>
      
      {/* Mobile Navigation */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-md transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-60' : 'max-h-0'}`}>
        <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
          <a href={`${homeLinkPrefix}#work`} className="py-2 hover:text-gray-600 transition-colors" onClick={() => setMobileMenuOpen(false)}>Work</a>
          <a href={`${homeLinkPrefix}#play`} className="py-2 hover:text-gray-600 transition-colors" onClick={() => setMobileMenuOpen(false)}>Play</a>
          <a href="https://www.linkedin.com/in/geoffschwarten" target="_blank" rel="noopener noreferrer" className="py-2 hover:text-gray-600 transition-colors flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
            <Linkedin size={20} /> LinkedIn
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
