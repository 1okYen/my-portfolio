import React, { useState } from 'react';
import { Menu, X, Home, User, Briefcase, Mail } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { id: 'home', label: 'ホーム', icon: Home },
    { id: 'about', label: 'プロフィール', icon: User },
    { id: 'portfolio', label: 'ポートフォリオ', icon: Briefcase },
    { id: 'contact', label: 'お問い合わせ', icon: Mail },
  ];

  const handleNavClick = (pageId: string) => {
    onPageChange(pageId);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-black text-white sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 lg:px-8 py-4">
        <button 
          onClick={() => handleNavClick('home')}
          className="text-xl font-bold hover:text-[#00ff80] transition-colors"
        >
          DESIGN PORTFOLIO
        </button>
        
        {/* Mobile menu toggle */}
        <button 
          className="lg:hidden"
          onClick={toggleMenu}
          aria-label="メニューを開く"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop navigation */}
        <nav className="hidden lg:block">
          <ul className="flex gap-8 list-none">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-2 hover:text-[#00ff80] transition-colors ${
                      currentPage === item.id ? 'text-[#00ff80]' : ''
                    }`}
                  >
                    <IconComponent size={16} />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

      </div>

      {/* Mobile navigation */}
      <nav className={`lg:hidden absolute top-full left-0 right-0 bg-black transition-transform duration-300 ${
        isMenuOpen ? 'transform translate-y-0' : 'transform -translate-y-full'
      }`}>
        <ul className="flex flex-col gap-4 p-4 list-none">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 hover:text-[#00ff80] transition-colors ${
                    currentPage === item.id ? 'text-[#00ff80]' : ''
                  }`}
                >
                  <IconComponent size={16} />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Navigation;