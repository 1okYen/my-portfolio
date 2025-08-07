import React, { useState } from 'react';
import { ExternalLink, Github, Filter, Search } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

interface PortfolioPageProps {
  onProjectSelect: (projectId: string) => void;
}

const PortfolioPage: React.FC<PortfolioPageProps> = ({ onProjectSelect }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const projects: Project[] = [
    {
      id: 'ecommerce-site',
      title: 'ウォッチデザイン',
      description: 'モダンでエレガントな腕時計のプロダクトデザイン。機能性と美しさを両立させた設計。',
      image: '/IMG-06.png',
      category: 'プロダクト',
      technologies: ['Rhino 3D', 'KeyShot', 'Photoshop'],
      featured: true
    },
    {
      id: 'package-design',
      title: 'パッケージデザイン',
      description: '食品ブランドのパッケージデザイン。商品の魅力を最大限に引き出すビジュアル表現。',
      image: '/IMG-11.png',
      category: 'グラフィック',
      technologies: ['Illustrator', 'Photoshop', '3D Modeling'],
      featured: true
    },
    {
      id: 'sticker-design',
      title: 'ステッカーデザイン',
      description: '音楽フェスのボランティア団体が配布するステッカーデザイン。イベントの魅力を表現したビジュアル。',
      image: '/IMG_2.png',
      category: 'グラフィック',
      technologies: ['Illustrator', 'Photoshop', 'Typography'],
      featured: true
    },
    {
      id: 'dashboard-app',
      title: '広告ポスターデザイン',
      description: 'イベント告知用のポスターデザイン。インパクトのあるビジュアルで注目度を向上。',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      category: 'グラフィック',
      technologies: ['Illustrator', 'Photoshop'],
      featured: false
    },
    {
      id: 'portfolio-site',
      title: 'モバイルアプリUI',
      description: 'ユーザビリティを重視したモバイルアプリのUIデザイン。直感的な操作性を実現。',
      image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      category: 'UI/UX',
      technologies: ['Figma', 'Sketch', 'Principle'],
      featured: false
    },
    {
      id: 'task-manager',
      title: '名刺・ショップカードデザイン',
      description: '個人事業主向けの名刺・ショップカードデザイン。ブランドイメージを効果的に表現。',
      image: 'https://images.pexels.com/photos/270360/pexels-photo-270360.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      category: 'グラフィック',
      technologies: ['Illustrator', 'Photoshop'],
      featured: false
    }
  ];

  const categories = [
    { id: 'all', label: 'すべて' },
    { id: 'プロダクト', label: 'プロダクト' },
    { id: 'グラフィック', label: 'グラフィック' },
    { id: 'UI/UX', label: 'UI/UX' },
    { id: 'ブランディング', label: 'ブランディング' }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredProjects = projects.filter(project => project.featured);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            ポートフォリオ
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            これまでに手がけた様々なデザインプロジェクトをご紹介します。
            プロダクトからUI/UXデザイン、印刷物まで、幅広い分野でのデザイン経験があります。
          </p>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center">
            注目のプロジェクト
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <article 
                key={project.id}
                className="bg-black rounded-lg overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
                onClick={() => onProjectSelect(project.id)}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#ff5a24] text-white px-3 py-1 rounded-full text-sm font-medium">
                      注目
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-[#00ff80]">{project.title}</h3>
                  <p className="text-gray-400 mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center">
            すべてのプロジェクト
          </h2>
          
          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-[#00ff80] text-black'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <Filter size={16} className="inline mr-2" />
                  {category.label}
                </button>
              ))}
            </div>
            <div className="relative flex-1 max-w-md">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="プロジェクトを検索..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-800 text-white rounded-full focus:outline-none focus:ring-2 focus:ring-[#00ff80]"
              />
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <article 
                key={project.id}
                className="bg-gray-900 rounded-lg overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
                onClick={() => onProjectSelect(project.id)}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-400 mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-[#00ff80] text-black text-xs rounded font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">該当するプロジェクトが見つかりませんでした。</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;