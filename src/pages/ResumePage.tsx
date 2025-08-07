import React from 'react';
import { Download, MapPin, Phone, Mail, Calendar, Award, Briefcase, GraduationCap } from 'lucide-react';

const ResumePage: React.FC = () => {
  const workExperience = [
    {
      period: "2023年4月 - 現在",
      company: "テックスタートアップ株式会社",
      position: "シニアフロントエンド開発者",
      description: [
        "React/TypeScriptを使用したWebアプリケーションの設計・開発をリード",
        "チームメンバーのメンタリングと技術指導",
        "コードレビューとアーキテクチャ設計",
        "パフォーマンス最適化とSEO対策の実装"
      ],
      technologies: ["React", "TypeScript", "Next.js", "GraphQL", "AWS"]
    },
    {
      period: "2021年4月 - 2023年3月",
      company: "デジタルエージェンシー株式会社",
      position: "フロントエンド開発者",
      description: [
        "企業サイトやECサイトの開発・保守",
        "UI/UXデザインの実装とユーザビリティ改善",
        "レスポンシブデザインとクロスブラウザ対応",
        "CMSとの連携とコンテンツ管理システムの構築"
      ],
      technologies: ["Vue.js", "Nuxt.js", "Sass", "WordPress", "PHP"]
    },
    {
      period: "2019年4月 - 2021年3月",
      company: "Web制作会社",
      position: "ジュニア開発者",
      description: [
        "HTML/CSS/JavaScriptを使用したWebサイト制作",
        "既存サイトの機能追加と保守",
        "デザインカンプからのコーディング",
        "基本的なSEO対策の実装"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "jQuery", "Bootstrap"]
    }
  ];

  const education = [
    {
      period: "2015年4月 - 2019年3月",
      school: "○○大学 情報工学部",
      degree: "学士（工学）",
      description: "コンピュータサイエンス、ソフトウェア工学、データベース設計を専攻"
    }
  ];

  const certifications = [
    {
      name: "AWS Certified Developer - Associate",
      issuer: "Amazon Web Services",
      date: "2023年6月",
      id: "AWS-DEV-2023-001"
    },
    {
      name: "React Developer Certification",
      issuer: "Meta",
      date: "2022年8月",
      id: "META-REACT-2022-001"
    },
    {
      name: "Google UX Design Certificate",
      issuer: "Google",
      date: "2021年12月",
      id: "GOOGLE-UX-2021-001"
    },
    {
      name: "基本情報技術者試験",
      issuer: "IPA（情報処理推進機構）",
      date: "2019年11月",
      id: "FE-2019-001"
    }
  ];

  const skills = {
    frontend: ["React", "Vue.js", "TypeScript", "Next.js", "Nuxt.js", "HTML5", "CSS3", "Sass", "Tailwind CSS"],
    backend: ["Node.js", "Express.js", "Python", "PHP", "GraphQL", "REST API"],
    database: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
    tools: ["Git", "Docker", "AWS", "Figma", "Adobe XD", "Webpack", "Vite"],
    testing: ["Jest", "Cypress", "React Testing Library", "Vitest"]
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <section className="py-16 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                履歴書・職務経歴書
              </h1>
              <p className="text-xl text-gray-300">
                田中太郎 - フロントエンド開発者
              </p>
            </div>
            <button className="flex items-center gap-2 bg-[#00ff80] text-black px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity">
              <Download size={20} />
              PDFダウンロード
            </button>
          </div>
        </div>
      </section>

      {/* Personal Info */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-8 text-[#00ff80]">基本情報</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#00ff80]">
                    <img 
                      src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop" 
                      alt="田中太郎"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">田中太郎</h3>
                    <p className="text-gray-400">フロントエンド開発者</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <MapPin size={20} className="text-[#ff5a24]" />
                    <span>東京都渋谷区</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={20} className="text-[#ff5a24]" />
                    <span>090-1234-5678</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={20} className="text-[#ff5a24]" />
                    <span>tanaka@example.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar size={20} className="text-[#ff5a24]" />
                    <span>1997年5月15日生まれ（27歳）</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-8 text-[#00ff80]">自己PR</h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  フロントエンド開発者として5年以上の経験を持ち、React/TypeScriptを中心とした
                  モダンなWebアプリケーション開発に従事してきました。
                </p>
                <p>
                  ユーザー体験を重視した開発を心がけ、パフォーマンス最適化やアクセシビリティ対応にも
                  積極的に取り組んでいます。また、チームワークを大切にし、
                  知識共有や後輩の指導にも力を入れています。
                </p>
                <p>
                  常に新しい技術にアンテナを張り、学習を継続することで、
                  より良いソリューションを提供できるよう努めています。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Experience */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#00ff80]">職歴</h2>
          <div className="space-y-8">
            {workExperience.map((job, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#ff5a24] mb-2">{job.position}</h3>
                    <p className="text-lg font-medium mb-2">{job.company}</p>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Briefcase size={16} />
                      <span>{job.period}</span>
                    </div>
                  </div>
                </div>
                <div className="mb-6">
                  <h4 className="font-bold mb-3">主な業務内容：</h4>
                  <ul className="space-y-2">
                    {job.description.map((desc, descIndex) => (
                      <li key={descIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-[#00ff80] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-300">{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-3">使用技術：</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-[#00ff80] text-black text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#00ff80]">学歴</h2>
          <div className="max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <div key={index} className="bg-black rounded-lg p-8">
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap size={24} className="text-[#ff5a24]" />
                  <h3 className="text-xl font-bold">{edu.school}</h3>
                </div>
                <p className="text-lg font-medium text-[#00ff80] mb-2">{edu.degree}</p>
                <p className="text-gray-400 mb-4">{edu.period}</p>
                <p className="text-gray-300">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#00ff80]">技術スキル</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-900 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-[#ff5a24]">フロントエンド</h3>
              <div className="flex flex-wrap gap-2">
                {skills.frontend.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-black text-gray-300 text-sm rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-[#ff5a24]">バックエンド</h3>
              <div className="flex flex-wrap gap-2">
                {skills.backend.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-black text-gray-300 text-sm rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-[#ff5a24]">データベース</h3>
              <div className="flex flex-wrap gap-2">
                {skills.database.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-black text-gray-300 text-sm rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-[#ff5a24]">ツール</h3>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-black text-gray-300 text-sm rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gray-900 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-[#ff5a24]">テスト</h3>
              <div className="flex flex-wrap gap-2">
                {skills.testing.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-black text-gray-300 text-sm rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#00ff80]">資格・認定</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-black rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <Award size={24} className="text-[#ff5a24] mt-1" />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-2">{cert.name}</h3>
                    <p className="text-gray-400 mb-1">{cert.issuer}</p>
                    <p className="text-sm text-[#00ff80]">{cert.date}</p>
                    <p className="text-xs text-gray-500 mt-2">認定ID: {cert.id}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#ff5a24] to-[#00ff80]">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6 text-black">
            詳細な履歴書をダウンロード
          </h2>
          <p className="text-xl mb-8 text-black/80">
            PDF形式の詳細な履歴書・職務経歴書をご用意しています
          </p>
          <button className="flex items-center gap-2 bg-black text-white px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity mx-auto">
            <Download size={20} />
            PDFダウンロード
          </button>
        </div>
      </section>
    </div>
  );
};

export default ResumePage;