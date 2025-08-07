import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-black text-white sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 lg:px-8 py-4">
        <a href="#" className="text-xl font-bold">
          REDOX
        </a>
        
        {/* Mobile menu toggle */}
        <button 
          className="lg:hidden"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop navigation */}
        <nav className="hidden lg:block">
          <ul className="flex gap-8 list-none">
            <li><a href="#" className="hover:text-[#00ff80] transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-[#00ff80] transition-colors">Pages</a></li>
            <li><a href="#" className="hover:text-[#00ff80] transition-colors">Portfolio</a></li>
            <li><a href="#" className="hover:text-[#00ff80] transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-[#00ff80] transition-colors">Shop</a></li>
            <li><a href="#" className="hover:text-[#00ff80] transition-colors">Contacts</a></li>
          </ul>
        </nav>

        <a 
          href="#" 
          className="hidden lg:inline-block bg-[#ff5a24] text-white px-6 py-2 rounded-full font-bold hover:opacity-80 transition-opacity"
        >
          Buy Now
        </a>
      </div>

      {/* Mobile navigation */}
      <nav className={`lg:hidden absolute top-full left-0 right-0 bg-black transition-transform duration-300 ${
        isMenuOpen ? 'transform translate-y-0' : 'transform -translate-y-full'
      }`}>
        <ul className="flex flex-col gap-4 p-4 list-none">
          <li><a href="#" className="hover:text-[#00ff80] transition-colors">Home</a></li>
          <li><a href="#" className="hover:text-[#00ff80] transition-colors">Pages</a></li>
          <li><a href="#" className="hover:text-[#00ff80] transition-colors">Portfolio</a></li>
          <li><a href="#" className="hover:text-[#00ff80] transition-colors">Blog</a></li>
          <li><a href="#" className="hover:text-[#00ff80] transition-colors">Shop</a></li>
          <li><a href="#" className="hover:text-[#00ff80] transition-colors">Contacts</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;