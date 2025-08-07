import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="bg-black text-white py-16 lg:py-24 text-center">
      <div className="max-w-4xl mx-auto px-4 lg:px-8">
        <h2 className="text-3xl lg:text-5xl font-bold mb-8">
          REDOX DIGITAL AGENCY
        </h2>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <span className="bg-[#00ff80] text-black px-6 py-2 rounded-full font-bold text-lg">
            ONLY $9
          </span>
          <a 
            href="#" 
            className="bg-[#00ff80] text-black px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity text-lg"
          >
            Buy Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;