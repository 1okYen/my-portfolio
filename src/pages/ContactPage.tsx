import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, MessageCircle } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // フォーム送信処理（実際の実装では適切なバックエンドAPIを呼び出し）
    console.log('フォーム送信:', formData);
    alert('お問い合わせありがとうございます。後日ご連絡いたします。');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'メール',
      value: '23tb2026@student.gs.chiba-u.jp',
      description: '24時間以内に返信いたします',
      action: 'mailto:23tb2026@student.gs.chiba-u.jp'
    },
    {
      icon: Phone,
      title: '電話',
      value: '090-1234-5678',
      description: '平日 9:00-18:00',
      action: 'tel:090-1234-5678'
    },
    {
      icon: MapPin,
      title: '所在地',
      value: '千葉県千葉市',
      description: '対面でのミーティングも可能です',
      action: null
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      name: 'GitHub',
      url: 'https://github.com/tanaka',
      color: '#333'
    },
    {
      icon: Linkedin,
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/tanaka',
      color: '#0077B5'
    },
    {
      icon: Twitter,
      name: 'Twitter',
      url: 'https://twitter.com/tanaka',
      color: '#1DA1F2'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            お問い合わせ
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            プロジェクトのご相談、お仕事のご依頼、技術的なご質問など、
            お気軽にお問い合わせください。できる限り迅速にご返信いたします。
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#00ff80]">
            連絡方法
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => {
              const IconComponent = method.icon;
              return (
                <div 
                  key={index}
                  className="bg-black rounded-lg p-8 text-center hover:transform hover:-translate-y-2 transition-all duration-300"
                >
                  <IconComponent size={48} className="text-[#ff5a24] mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">{method.title}</h3>
                  <p className="text-lg text-[#00ff80] mb-2">{method.value}</p>
                  <p className="text-gray-400 mb-4">{method.description}</p>
                  {method.action && (
                    <a 
                      href={method.action}
                      className="inline-block bg-[#00ff80] text-black px-6 py-2 rounded-full font-medium hover:opacity-80 transition-opacity"
                    >
                      連絡する
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#00ff80]">
            お問い合わせフォーム
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  お名前 <span className="text-[#ff5a24]">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ff80] border border-gray-700"
                  placeholder="田中太郎"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  メールアドレス <span className="text-[#ff5a24]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ff80] border border-gray-700"
                  placeholder="tanaka@example.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium mb-2">
                件名 <span className="text-[#ff5a24]">*</span>
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ff80] border border-gray-700"
                placeholder="プロジェクトのご相談"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                メッセージ <span className="text-[#ff5a24]">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ff80] border border-gray-700 resize-vertical"
                placeholder="お問い合わせ内容をご記入ください..."
              />
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#00ff80] text-black px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity"
              >
                <Send size={20} />
                送信する
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Social Links */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12 text-[#00ff80]">
            SNS・その他
          </h2>
          <div className="flex justify-center gap-8">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-3 p-6 bg-black rounded-lg hover:transform hover:-translate-y-2 transition-all duration-300 group"
                >
                  <IconComponent 
                    size={48} 
                    className="text-gray-400 group-hover:text-[#00ff80] transition-colors"
                  />
                  <span className="font-medium">{social.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center text-[#00ff80]">
            所在地
          </h2>
          <div className="bg-gray-900 rounded-lg p-8 text-center">
            <MapPin size={48} className="text-[#ff5a24] mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">千葉県千葉市</h3>
            <p className="text-gray-400 mb-6">
              詳細な住所は、お打ち合わせの際にお伝えいたします。<br />
              オンラインでのミーティングも対応可能です。
            </p>
            <div className="bg-black rounded-lg p-8 text-gray-400">
              <MessageCircle size={32} className="mx-auto mb-4" />
              <p>Google Mapsの埋め込みは実装時に追加予定</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#ff5a24] to-[#00ff80]">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6 text-black">
            プロジェクトを始めませんか？
          </h2>
          <p className="text-xl mb-8 text-black/80">
            あなたのアイデアを形にするお手伝いをさせてください
          </p>
          <a 
            href="mailto:tanaka@example.com"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 rounded-full font-bold hover:opacity-80 transition-opacity"
          >
            <Mail size={20} />
            今すぐ相談する
          </a>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;