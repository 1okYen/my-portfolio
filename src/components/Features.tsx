import React from 'react';
import { Code, Smartphone } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 text-center">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div className="group">
            <Code className="w-16 h-16 text-[#ff5a24] mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-2xl font-bold mb-4 text-gray-900">
              Pixel Perfect and Clean Code
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Code is commented, modular and easy to customize. Built with modern best practices and scalable architecture.
            </p>
          </div>
          
          <div className="group">
            <Smartphone className="w-16 h-16 text-[#00ff80] mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-2xl font-bold mb-4 text-gray-900">
              Responsive and Retina Ready
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Looks great on all devices and high-resolution screens. Optimized for performance and accessibility.
            </p>
          </div>
        </div>
        
        <a 
          href="#" 
          className="inline-block bg-[#ff5a24] text-white px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity"
        >
          Online Documentation
        </a>
      </div>
    </section>
  );
};

export default Features;