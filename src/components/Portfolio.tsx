import React from 'react';

interface PortfolioItem {
  id: number;
  title: string;
  image: string;
  category: string;
}

const Portfolio: React.FC = () => {
  const portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      title: "Creative Agency",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Web Design"
    },
    {
      id: 2,
      title: "Design Studio",
      image: "https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Branding"
    },
    {
      id: 3,
      title: "Work Showcase",
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Portfolio"
    },
    {
      id: 4,
      title: "Digital Identity",
      image: "https://images.pexels.com/photos/270360/pexels-photo-270360.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Identity"
    },
    {
      id: 5,
      title: "Mobile App",
      image: "https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "Mobile"
    },
    {
      id: 6,
      title: "E-commerce",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      category: "E-commerce"
    }
  ];

  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {portfolioItems.map((item) => (
            <article 
              key={item.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <div className="p-6">
                <span className="text-sm text-[#ff5a24] font-semibold mb-2 block">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-gray-900">
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
        
        <a 
          href="#" 
          className="inline-block bg-[#ff5a24] text-white px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity"
        >
          View All Works
        </a>
      </div>
    </section>
  );
};

export default Portfolio;