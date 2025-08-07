import React from 'react';
import { MapPin, Calendar, Award, Heart, Palette, Eye, Smartphone, Code, Database, Settings } from 'lucide-react';

const AboutPage: React.FC = () => {
  const education = [
    {
      year: "2023 - 現在",
      school: "千葉大学 工学部 総合工学科 デザインコース",
      degree: "学士（デザイン）",
      description: "プロダクトデザイン、コミュニケーションデザイン、トランスポーテーションデザインを専攻中"
    }
  ];

  const skillCategories = [
    {
      title: "グラフィックデザイン",
      icon: Palette,
      color: "#00ff80",
      skills: [
        { name: "Adobe Illustrator", level: 95 },
        { name: "Adobe Photoshop", level: 90 },
        { name: "Adobe InDesign", level: 85 },
        { name: "ロゴデザイン", level: 92 },
        { name: "タイポグラフィ", level: 88 },
        { name: "色彩設計", level: 90 }
      ]
    },
    {
      title: "Webデザイン",
      icon: Eye,
      color: "#ff5a24",
      skills: [
        { name: "Figma", level: 90 },
        { name: "Adobe XD", level: 85 },
        { name: "Sketch", level: 80 },
        { name: "UI/UXデザイン", level: 88 },
        { name: "プロトタイピング", level: 85 },
        { name: "レスポンシブデザイン", level: 87 }
      ]
    },
    {
      title: "その他スキル",
      icon: Settings,
      color: "#00ff80",
      skills: [
        { name: "HTML/CSS", level: 75 },
        { name: "JavaScript基礎", level: 65 },
        { name: "写真撮影", level: 80 },
        { name: "動画編集", level: 70 },
        { name: "3Dモデリング", level: 60 }
      ]
    }
  ];

  const certifications = [
    {
      name: "実用英語技能検定準1級",
      issuer: "公益財団法人 日本英語検定協会",
      year: "2023",
      icon: "📝"
    },
    {
      name: "空気銃所持許可証",
      issuer: "千葉県公安委員会",
      year: "2024",
      icon: "🔫"
    },
    {
      name: "学芸員資格取得予定",
      issuer: "文化庁",
      year: "2025",
      icon: "🏛️"
    }
  ];

  const interests = [
    "新しいデザイントレンドの研究",
    "タイポグラフィの探求",
    "デザインシステムの構築",
    "ブランディングの研究",
    "写真・映像制作"
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                こんにちは、
                <span className="text-[#00ff80]">秋山太壱</span>です
              </h1>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                2023年に千葉大学工学部デザインコースに入学。プロダクトデザインを中心に、人とモノとの関係性や体験を丁寧に捉え、使い手の心と日常に寄り添うかたちを探求しています。単に“使える”だけでなく、“使いたくなる”、“持ちたくなる”モノを目指し、機能性・感性・社会性のバランスを意識した設計をおこなっています。
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#ff5a24]" />
                  <span>千葉, 日本</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-[#ff5a24]" />
                  <span>大学3年生</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-80 h-80 mx-auto rounded-full overflow-hidden border-4 border-[#00ff80]">
                <img 
                  src="/IMG_3339.JPG" 
                  alt="田中太郎のプロフィール写真"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center">
            経歴
          </h2>
          <div className="max-w-4xl mx-auto">
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center">
            学歴
          </h2>
          <div className="max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#00ff80]">{edu.school}</h3>
                  <span className="text-sm text-gray-400">{edu.year}</span>
                </div>
                <p className="text-[#ff5a24] font-medium mb-2">{edu.degree}</p>
                <p className="text-gray-300">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-center">
            スキル
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon;
              return (
                <div key={categoryIndex} className="bg-black rounded-lg p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <IconComponent 
                      size={32} 
                      style={{ color: category.color }}
                    />
                    <h3 className="text-xl font-bold">{category.title}</h3>
                  </div>
                  <div className="space-y-6">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="group">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{skill.name}</span>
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
                <h3 className="text-lg font-bold mb-2 text-[#00ff80]">{cert.name}</h3>
                <p className="text-gray-400 mb-2">{cert.issuer}</p>
                <p className="text-sm text-[#ff5a24] font-medium">{cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                デザインへの想い
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                私は「デザインは人と人をつなぐ架け橋」という信念のもと、制作に取り組んでいます。
                単に美しいだけでなく、メッセージを正確に伝え、見る人の心に響くデザインを創造することを心がけています。
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                常に新しいデザイントレンドにアンテナを張り、学び続けることで、より良いソリューションを提供できるよう努めています。
                また、チームワークを大切にし、知識の共有と相互成長を重視しています。
              </p>
            </div>
            <div className="bg-black rounded-lg p-8">
              <h3 className="text-xl font-bold mb-6 text-[#00ff80]">興味・関心</h3>
              <ul className="space-y-3">
                {interests.map((interest, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#ff5a24] rounded-full"></div>
                    <span className="text-gray-300">{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-[#ff5a24] to-[#00ff80]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-black mb-2">100+</div>
              <div className="text-black/80">完成プロジェクト</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">5+</div>
              <div className="text-black/80">年の経験</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">30+</div>
              <div className="text-black/80">満足したクライアント</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">100%</div>
              <div className="text-black/80">情熱</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;