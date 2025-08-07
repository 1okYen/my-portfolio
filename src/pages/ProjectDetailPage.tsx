import React, { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Calendar, Users, Award } from 'lucide-react';

interface ProjectDetailPageProps {
  projectId: string;
  onBack: () => void;
}

const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ projectId, onBack }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // プロジェクトデータ（実際の実装では外部データソースから取得）
  const projectData: { [key: string]: any } = {
    'ecommerce-site': {
      title: 'Chronoznero（クロノスネロ）',
      subtitle: '〜途切れぬ時間のオーナーに。〜',
      description: '「もしも orenznero の腕時計があったら？」という発想から誕生したコンセプトウォッチ。Pentelのシャープペン「orenznero」の特徴である自動芯出し機構と独自のグリップデザインを着想源とし、その世界観とユーザー体験を時計に落とし込んだプロダクトデザインです。',
      longDescription: `
        「もしも orenznero の腕時計があったら？」という発想から誕生したコンセプトウォッチ「Chronoznero（クロノスネロ）」。
        本プロジェクトは、Pentelのシャープペン「orenznero」の特徴である自動芯出し機構と独自のグリップデザインを着想源とし、
        その世界観とユーザー体験を時計に落とし込んだものです。

        時計のベゼル（縁部）は orenznero のグリップをモチーフに再構成されており、
        視覚的・触覚的にも集中力を象徴するデザインとなっています。
        ベゼルの1回転＝30分として、タイムマネジメントやポモドーロテクニックの実践に適した
        「集中のための30分」を視覚化・計測できる機能を持っています。
      `,
      technologies: ['Autodesk Fusion 360', 'Adobe Illustrator', 'Adobe Photoshop', '3Dモデリング', 'プロダクトデザイン'],
      images: [
        '/IMG-06.png',
        '/IMG-07.png',
        '/IMG-08.png',
        '/IMG-09.png'
      ],
      features: [
        'orenzneroのグリップデザインを再構成したベゼル',
        '集中力を象徴する半分ギザギザデザイン',
        '30分計測機能（ポモドーロテクニック対応）',
        'タイムマネジメント支援機能',
        'Nero（ブラック）・Bianco（ホワイト）の2色展開',
        'ビジネスからカジュアルまで対応するデザイン',
        '視覚的・触覚的な集中体験の提供',
        'ウェアラブルツールとしての機能性'
      ],
      challenges: [
        {
          title: 'orenzneroの世界観の時計への落とし込み',
          description: 'シャープペンの特徴的なグリップデザインと自動芯出し機構のコンセプトを、時計という異なるプロダクトに自然に融合させる設計の実現'
        },
        {
          title: '集中体験の視覚化',
          description: '抽象的な「集中」という概念を、具体的な時計の機能とデザインで表現し、ユーザーに価値ある体験を提供する仕組みの構築'
        },
        {
          title: 'ターゲットユーザーへの訴求',
          description: '20〜30代のビジネスパーソンやガジェット好きが「本当に欲しい」と思える魅力的なプロダクトデザインの実現'
        }
      ],
      duration: '4ヶ月',
      team: '個人プロジェクト',
      role: 'プロダクトデザイナー',
      status: 'コンセプトデザイン完成'
    },
    'mobile-app-ui': {
      title: 'Webサイトデザイン',
      subtitle: 'コーポレートサイトのリニューアル',
      description: '老舗製造業企業のコーポレートサイトリニューアル。伝統と革新を表現するデザインで、企業の新たな魅力を発信しました。',
      longDescription: `
        このプロジェクトでは、創業100年を超える製造業企業のデジタル変革をサポートしました。
        徹底的な企業分析とターゲット調査を実施し、
        伝統的な価値観と現代的なデザインを融合させたWebサイトを制作しました
    }
  }
}。

        レスポンシブデザインの実装により、あらゆるデバイスで最適な閲覧体験を提供し、
        SEO対策とアクセシビリティにも配慮した設計を行いました。
      `,
      technologies: ['Figma', 'Adobe XD', 'Photoshop', 'HTML/CSS', 'JavaScript'],
      images: [
        'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
        'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop'
      ],
      features: [
        'レスポンシブWebデザイン',
        'ユーザビリティ重視のUI設計',
        'SEO最適化',
        'アクセシビリティ対応',
        'CMS連携対応',
        'レスポンシブデザイン',
        'パフォーマンス最適化',
        'クロスブラウザ対応'
      ],
      challenges: [
        {
          title: '伝統と革新の融合',
          description: '企業の歴史と伝統を尊重しながら、現代的で魅力的なデザインを実現'
        },
        {
          title: 'ユーザビリティの向上',
          description: '幅広い年齢層のユーザーが使いやすいインターフェースを設計'
        },
        {
          title: 'コンテンツ戦略',
          description: '企業の強みを効果的に伝える情報設計とコンテンツ構成を策定'
        }
      ],
      duration: '4ヶ月',
      team: '3人',
      role: 'Webデザイナー',
      status: 'リリース済み'
    },
    'package-design': {
      title: 'tekumo（てくも）',
      subtitle: 'てくてく、持ってく離乳食。',
      description: '赤ちゃんとのおでかけがもっと快適に。従来の離乳食パッケージが抱えていた課題を解消するために生まれたチューブ状離乳食パッケージです。',
      longDescription: `
        「tekumo」は、従来の離乳食パッケージが抱えていた課題——持ち運びにくさ、手の汚れやすさ、
        屋外での使用の難しさ——を解消するために生まれたチューブ状離乳食パッケージです。
        
        保育士や保護者へのヒアリング・アンケート調査を通じて、リアルな使用シーンのニーズを収集し、
        パウチや瓶、カップタイプなど従来の離乳食パッケージを分析した結果、
        「外出先でも食べさせやすいチューブ型」が最適解という結論に至りました。
        
        手のサイズにフィットし、押し出しやすい形状を粘土プロトタイピングで検証し、
        赤ちゃんの口に合う専用スプーン付きキャップを開発。
        使いやすさと見た目のやさしさを両立した柔らかな曲線フォルムに決定しました。
      `,
      technologies: ['Adobe Illustrator', 'Adobe Photoshop', '3Dモデリング', 'プロトタイピング', 'パッケージデザイン'],
      images: [
        '/IMG-11.png',
        '/IMG-12.png',
        '/IMG-13.png',
        '/IMG-14.png'
      ],
      features: [
        'チューブ型による持ち運びやすさの実現',
        '専用スプーン付きキャップの開発',
        '手が汚れにくい押し出し式設計',
        '月齢別カラーバリエーションで視認性向上',
        '食材イラストを中心とした親しみやすいグラフィック',
        '外出先での使用に最適化された形状',
        '赤ちゃんの口に合わせたスプーン設計',
        '栄養と味覚の成長に配慮したラインナップ'
      ],
      challenges: [
        {
          title: '従来パッケージの課題解決',
          description: '持ち運びにくさ、手の汚れやすさ、屋外での使用の難しさという3つの課題を同時に解決する新しいパッケージ形状の開発'
        },
        {
          title: '使いやすさと安全性の両立',
          description: '赤ちゃんが使用することを前提とした安全性を確保しながら、保護者にとって使いやすい機能性を実現'
        },
        {
          title: 'ユーザーニーズの的確な把握',
          description: '保育士や保護者への徹底的なヒアリング・アンケート調査により、リアルな使用シーンのニーズを正確に把握'
        }
      ],
      duration: '2ヶ月',
      team: '4人',
      role: 'パッケージデザイナー',
      status: 'コンセプトデザイン完成'
    },
    'sticker-design': {
      title: 'ステッカーデザイン',
      subtitle: '音楽フェスボランティア団体配布用ステッカー',
      description: '地域の音楽フェスティバルでボランティア活動を行う団体のために制作したステッカーデザイン。音楽の楽しさとボランティア精神を表現しました。',
      liveUrl: 'https://fescitysoga.org/2025/05/591/',
      longDescription: `
        このプロジェクトでは、地域の音楽フェスティバルで活動するボランティア団体の
        アイデンティティを表現するステッカーをデザインしました。
        
        音楽の持つエネルギーと、ボランティア活動の温かさを両立させることを目標に、
        親しみやすく覚えやすいビジュアルを追求しました。
        
        配布用として大量印刷にも対応できるよう、色数を抑えながらも
        インパクトのあるデザインに仕上げています。
      `,
      technologies: ['Adobe Illustrator', 'Adobe Photoshop', 'Typography', 'Color Theory', 'Print Design'],
      images: [
        '/IMG_2.png',
        '/IMG_3564.JPG'
      ],
      features: [
        '音楽フェスの雰囲気を表現したデザイン',
        'ボランティア精神を込めたメッセージ',
        '大量印刷に適した色数設計',
        '親しみやすいイラストレーション',
        '耐久性を考慮した素材選定',
        'サイズバリエーションの展開',
        'ブランドガイドラインの策定',
        'コスト効率を重視した印刷仕様'
      ],
      challenges: [
        {
          title: '音楽とボランティアの融合',
          description: '音楽の楽しさとボランティア活動の真摯さを両立させるビジュアル表現の実現'
        },
        {
          title: '印刷コストの最適化',
          description: '限られた予算内で高品質な仕上がりを実現するための色数とデザインの工夫'
        },
        {
          title: '幅広い年齢層への訴求',
          description: '音楽フェス参加者の多様な年齢層に響くデザインバランスの追求'
        }
      ],
      duration: '2ヶ月',
      team: '2人',
      role: 'グラフィックデザイナー',
      status: '配布完了'
    }
  };

  const project = projectData[projectId];

  if (!project) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">プロジェクトが見つかりません</h1>
          <button 
            onClick={onBack}
            className="bg-[#00ff80] text-black px-6 py-2 rounded-full font-bold hover:opacity-80 transition-opacity"
          >
            戻る
          </button>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <section className="py-8 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            ポートフォリオに戻る
          </button>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-2">{project.title}</h1>
              <p className="text-xl text-gray-300">{project.subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Info */}
      <section className="py-8 bg-black">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8 mb-12">
            <div className="flex items-center gap-3">
              <Calendar className="text-[#ff5a24]" size={24} />
              <div>
                <div className="text-sm text-gray-400">期間</div>
                <div className="font-medium">{project.duration}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="text-[#ff5a24]" size={24} />
              <div>
                <div className="text-sm text-gray-400">チーム</div>
                <div className="font-medium">{project.team}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Award className="text-[#ff5a24]" size={24} />
              <div>
                <div className="text-sm text-gray-400">役割</div>
                <div className="font-medium">{project.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-[#00ff80] rounded-full"></div>
              <div>
                <div className="text-sm text-gray-400">ステータス</div>
                <div className="font-medium">{project.status}</div>
              </div>
            </div>
            {project.liveUrl && (
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-[#ff5a24] rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">🔗</span>
                </div>
                <div>
                  <div className="text-sm text-gray-400">リンク</div>
                  <a 
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#00ff80] hover:text-white transition-colors"
                  >
                    サイトを見る
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Image Slider */}
      <section className="py-8 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="relative">
            {/* Main Image */}
            <div className="relative w-full h-96 lg:h-[600px] rounded-lg overflow-hidden bg-gray-800 flex items-center justify-center">
              <img 
                src={project.images[currentImageIndex]} 
                alt={`${project.title} - 画像 ${currentImageIndex + 1}`}
                className="max-w-full max-h-full object-contain"
              />
              
              {/* Navigation Buttons */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                    aria-label="前の画像"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                    aria-label="次の画像"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}

              {/* Image Counter */}
              <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {project.images.length}
              </div>
            </div>

            {/* Dots Indicator */}
            {project.images.length > 1 && (
              <div className="flex justify-center mt-6 gap-2">
                {project.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToImage(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentImageIndex 
                        ? 'bg-[#00ff80]' 
                        : 'bg-gray-600 hover:bg-gray-400'
                    }`}
                    aria-label={`画像 ${index + 1} を表示`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-6 text-[#00ff80]">プロジェクト概要</h2>
                      className="max-w-full max-h-full object-contain"
              <div className="prose prose-invert">
                {project.longDescription.split('\n\n').map((paragraph: string, index: number) => (
                  <p key={index} className="text-gray-300 mb-4 leading-relaxed">
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-6 text-[#00ff80]">デザイン特徴</h3>
              <ul className="space-y-3">
                {project.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#ff5a24] rounded-full"></div>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center text-[#00ff80]">使用ツール</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {project.technologies.map((tech: string, index: number) => (
              <span 
                key={index}
                className="px-6 py-3 bg-black text-white rounded-full font-medium border border-gray-700 hover:border-[#00ff80] transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-2xl font-bold mb-12 text-center text-[#00ff80]">デザインの挑戦</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {project.challenges.map((challenge: any, index: number) => (
              <div key={index} className="bg-gray-900 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 text-[#ff5a24]">{challenge.title}</h3>
                <p className="text-gray-300 leading-relaxed">{challenge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Thumbnail Gallery */}
      {project.images.length > 1 && (
        <section className="py-16 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <h2 className="text-2xl font-bold mb-8 text-center text-[#00ff80]">ギャラリー</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.images.map((image: string, index: number) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`relative aspect-square rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 ${
                    index === currentImageIndex ? 'ring-2 ring-[#00ff80]' : ''
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${project.title} サムネイル ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                  {index === currentImageIndex && (
                    <div className="absolute inset-0 bg-[#00ff80]/20"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#ff5a24] to-[#00ff80]">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6 text-black">
            他のプロジェクトも見てみませんか？
          </h2>
          <button 
            onClick={onBack}
            className="bg-black text-white px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity"
          >
            ポートフォリオに戻る
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetailPage;