import React, { useState } from 'react';
import { Search } from 'lucide-react';

const Hero: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Search query:', searchQuery);
      // Implement search functionality here
    }
  };

  return (
    <section className="bg-black text-white py-16 lg:py-24 min-h-[80vh] flex items-center relative overflow-hidden">
      {/* Background image overlay */}
      <div 
        className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: -1
        }}
      />
      
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
        <div className="max-w-2xl text-center lg:text-left">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Build agency websites with{' '}
            <span className="text-[#00ff80]">Redox</span> – HTML Template
          </h1>
          <p className="text-xl lg:text-2xl mb-8 text-gray-300">
            Creative & digital portfolio that will tell your story
          </p>
          <a 
            href="#portfolio" 
            className="inline-block bg-[#00ff80] text-black px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity"
          >
            Explore Now
          </a>
        </div>

        <div className="w-full max-w-md lg:max-w-sm">
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="w-full px-4 py-3 rounded-full bg-white text-black focus:outline-none focus:ring-2 focus:ring-[#00ff80]"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
            </div>
            <button 
              type="submit"
              className="bg-white text-black px-6 py-3 rounded-full font-bold hover:opacity-80 transition-opacity"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;