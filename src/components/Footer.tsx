
import React from 'react';
import { Separator } from '@/components/ui/separator';
import { Linkedin } from 'lucide-react';

const Footer: React.FC<{ homeLinkPrefix?: string }> = ({ homeLinkPrefix = '' }) => {
  return (
    <footer className="bg-white py-12">
      <div className="container mx-auto px-6">
        <Separator className="mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <a href={`${homeLinkPrefix}#`} className="text-xl font-bold">Geoff Schwarten</a>
          </div>
          
          <nav className="flex gap-8 mb-4 md:mb-0 items-center">
            <a href={`${homeLinkPrefix}#about`} className="text-sm text-gray-600 hover:text-black transition-colors">About</a>
            <a href={`${homeLinkPrefix}#work`} className="text-sm text-gray-600 hover:text-black transition-colors">Work</a>
            <a href={`${homeLinkPrefix}#play`} className="text-sm text-gray-600 hover:text-black transition-colors">Play</a>
            <a href="https://www.linkedin.com/in/geoffschwarten" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-black transition-colors">
              <Linkedin size={18} />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
