import React from 'react';
import { ArrowRight, Star, Palette, Smartphone, Eye } from 'lucide-react';

interface HomePageProps {
  onPageChange: (page: string) => void;
  onProjectSelect: (projectId: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onPageChange, onProjectSelect }) => {
  const highlights = [
    {
      id: 'ecommerce-site',
      title: "ウォッチデザイン",
      description: "モダンでエレガントな腕時計のプロダクトデザイン",
      image: "/IMG-06.png",
      tech: ["Rhino 3D", "KeyShot", "Photoshop"]
    },
    {
      id: 'sticker-design',
      title: "ステッカーデザイン",
      description: "音楽フェスのボランティア団体が配布するステッカーデザイン",
      image: "/IMG_2.png",
      tech: ["Illustrator", "Photoshop", "Typography"]
    },
    {
      id: 'package-design',
      title: "パッケージデザイン",
      description: "食品ブランドのパッケージデザイン。商品の魅力を最大限に引き出すビジュアル表現",
      image: "/IMG-11.png",
      tech: ["Illustrator", "Photoshop", "3D Modeling"]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 min-h-[80vh] flex items-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: -1
          }}
        />
        
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              プロダクトデザイナーとして
              <span className="text-[#00ff80]">革新的な</span>
              ビジュアルデザインを創造
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-gray-300">
              ブランドの価値をカタチに表現し、人々の心に響くデザインを創り出しています
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => onPageChange('portfolio')}
                className="inline-flex items-center gap-2 bg-[#00ff80] text-black px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity"
              >
                作品を見る
                <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => onPageChange('about')}
                className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-black transition-all"
              >
                プロフィール
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Overview */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center">
            得意分野
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <Palette className="w-16 h-16 text-[#00ff80] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-bold mb-2">プロダクトデザイン</h3>
              <p className="text-gray-400">ユーザーの体験を重視した使いやすく美しいプロダクトデザインの制作</p>
            </div>
            <div className="text-center group">
              <Eye className="w-16 h-16 text-[#ff5a24] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-bold mb-2">ビジュアルデザイン</h3>
              <p className="text-gray-400">印刷物・Web・パッケージなど様々な媒体でのビジュアル表現</p>
            </div>
            <div className="text-center group">
              <Smartphone className="w-16 h-16 text-[#00ff80] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-bold mb-2">UI/UXデザイン</h3>
              <p className="text-gray-400">ユーザビリティを重視したインターフェースデザインとプロトタイピング</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Works */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">
              注目の作品
            </h2>
            <button 
              onClick={() => onPageChange('portfolio')}
              className="inline-flex items-center gap-2 text-[#00ff80] hover:text-white transition-colors"
            >
              すべて見る
              <ArrowRight size={20} />
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlights.map((work, index) => (
              <article 
                key={index}
                className="bg-gray-900 rounded-lg overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
                onClick={() => onProjectSelect(work.id)}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={work.image} 
                    alt={work.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{work.title}</h3>
                  <p className="text-gray-400 mb-4">{work.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {work.tech.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-[#00ff80] text-black text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#ff5a24] to-[#00ff80]">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-black">
            一緒にプロジェクトを始めませんか？
          </h2>
          <p className="text-xl mb-8 text-black/80">
            あなたのアイデアを形にするお手伝いをさせてください
          </p>
          <button 
            onClick={() => onPageChange('contact')}
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity"
          >
            お問い合わせ
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;