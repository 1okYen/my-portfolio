import React from 'react';
import { Clock, Rocket } from 'lucide-react';

const ComingSoon: React.FC = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-5xl font-bold mb-12 text-gray-900">
          Coming Soon
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl p-12 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Clock className="w-16 h-16 text-[#ff5a24] mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4 text-gray-900">New Portfolio Platform</h3>
            <p className="text-gray-600 text-lg">
              An innovative way to showcase creative work with interactive features and real-time collaboration tools.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-12 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <Rocket className="w-16 h-16 text-[#00ff80] mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4 text-gray-900">AI-Powered Design Tools</h3>
            <p className="text-gray-600 text-lg">
              Revolutionary design assistance powered by artificial intelligence to streamline your creative workflow.
            </p>
          </div>
        </div>
        
        <a 
          href="#" 
          className="inline-block bg-[#00ff80] text-black px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity"
        >
          Get Notified
        </a>
      </div>
    </section>
  );
};

export default ComingSoon;