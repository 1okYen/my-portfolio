import React from 'react';
import { Code, Palette, Database, Globe, Smartphone, Settings } from 'lucide-react';

const SkillsPage: React.FC = () => {
  const skillCategories = [
    {
      title: "フロントエンド",
      icon: Code,
      color: "#00ff80",
      skills: [
        { name: "React", level: 95, icon: "⚛️" },
        { name: "TypeScript", level: 90, icon: "🔷" },
        { name: "Vue.js", level: 85, icon: "💚" },
        { name: "Next.js", level: 88, icon: "▲" },
        { name: "HTML5", level: 98, icon: "🌐" },
        { name: "CSS3", level: 95, icon: "🎨" },
        { name: "Tailwind CSS", level: 92, icon: "💨" },
        { name: "Sass/SCSS", level: 88, icon: "💄" }
      ]
    },
    {
      title: "バックエンド",
      icon: Database,
      color: "#ff5a24",
      skills: [
        { name: "Node.js", level: 80, icon: "🟢" },
        { name: "Express.js", level: 75, icon: "🚂" },
        { name: "Python", level: 70, icon: "🐍" },
        { name: "PostgreSQL", level: 78, icon: "🐘" },
        { name: "MongoDB", level: 72, icon: "🍃" },
        { name: "GraphQL", level: 68, icon: "📊" }
      ]
    },
    {
      title: "デザイン・UI/UX",
      icon: Palette,
      color: "#00ff80",
      skills: [
        { name: "Figma", level: 90, icon: "🎨" },
        { name: "Adobe XD", level: 85, icon: "🔷" },
        { name: "Photoshop", level: 80, icon: "🖼️" },
        { name: "Illustrator", level: 75, icon: "✏️" },
        { name: "Sketch", level: 70, icon: "💎" }
      ]
    },
    {
      title: "ツール・その他",
      icon: Settings,
      color: "#ff5a24",
      skills: [
        { name: "Git", level: 95, icon: "🔀" },
        { name: "Docker", level: 75, icon: "🐳" },
        { name: "AWS", level: 70, icon: "☁️" },
        { name: "Webpack", level: 80, icon: "📦" },
        { name: "Jest", level: 85, icon: "🧪" },
        { name: "Cypress", level: 78, icon: "🌲" }
      ]
    }
  ];

  const certifications = [
    {
      title: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      year: "2023",
      icon: "☁️"
    },
    {
      title: "React Developer Certification",
      issuer: "Meta",
      year: "2022",
      icon: "⚛️"
    },
    {
      title: "Google UX Design Certificate",
      issuer: "Google",
      year: "2021",
      icon: "🎨"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            技術スキル
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            モダンな技術スタックを駆使して、高品質なWebアプリケーションを開発しています。
            常に新しい技術を学び、スキルの向上に努めています。
          </p>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {skillCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon;
              return (
                <div key={categoryIndex} className="bg-black rounded-lg p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <IconComponent 
                      size={32} 
                      style={{ color: category.color }}
                    />
                    <h2 className="text-2xl font-bold">{category.title}</h2>
                  </div>
                  <div className="space-y-6">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="group">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{skill.icon}</span>
                            <span className="font-medium">{skill.name}</span>
                          </div>
                          <span className="text-sm text-gray-400">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-2">
                          <div 
                            className="h-2 rounded-full transition-all duration-1000 ease-out group-hover:animate-pulse"
                            style={{ 
                              width: `${skill.level}%`,
                              backgroundColor: category.color
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center">
            資格・認定
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="bg-gray-900 rounded-lg p-6 text-center hover:transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{cert.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-[#00ff80]">{cert.title}</h3>
                <p className="text-gray-400 mb-2">{cert.issuer}</p>
                <p className="text-sm text-[#ff5a24] font-medium">{cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Journey */}
      <section className="py-16 bg-gradient-to-r from-[#ff5a24] to-[#00ff80]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-black">
            継続的な学習
          </h2>
          <p className="text-xl mb-8 text-black/80 max-w-3xl mx-auto">
            技術の進歩は止まりません。私も常に新しいことを学び、スキルを磨き続けています。
            現在は機械学習とWebAssemblyについて学習中です。
          </p>
          <div className="grid md:grid-cols-3 gap-8 text-black">
            <div className="bg-black/10 rounded-lg p-6">
              <Globe size={48} className="mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Web3.0技術</h3>
              <p className="text-black/80">ブロックチェーンとdApps開発</p>
            </div>
            <div className="bg-black/10 rounded-lg p-6">
              <Smartphone size={48} className="mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">モバイル開発</h3>
              <p className="text-black/80">React NativeとFlutter</p>
            </div>
            <div className="bg-black/10 rounded-lg p-6">
              <Settings size={48} className="mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">DevOps</h3>
              <p className="text-black/80">CI/CDとクラウドインフラ</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SkillsPage;