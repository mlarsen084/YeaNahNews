
import React, { useEffect } from 'react';
import { Article } from '../types';
import YeaNaTake from './YeaNaTake';

interface ArticlePageProps {
  article: Article;
  onBack: () => void;
}

const ArticlePage: React.FC<ArticlePageProps> = ({ article, onBack }) => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [article.id]);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center gap-2 bg-white text-black px-4 py-2 livery-skew font-black hover:bg-orange-600 transition-colors uppercase italic"
      >
        &larr; BACK TO FRONT PAGE
      </button>

      <article>
        <div className="mb-8">
          <span className="bg-orange-600 text-black px-3 py-1 font-black text-sm livery-skew brand-font inline-block mb-4">
            {article.category}
          </span>
          <h1 className="text-5xl md:text-7xl leading-none mb-6 text-white text-stroke">
            {article.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 border-y-2 border-white/10 py-4 uppercase font-black text-xs md:text-sm tracking-tighter text-white/60">
            <div className="flex items-center gap-2">
              <span className="text-orange-500">WORDS BY:</span> {article.author}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-orange-500">POSTED:</span> {article.date}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-orange-500">READ TIME:</span> 3 MINS
            </div>
          </div>
        </div>

        <div className="relative mb-12 border-4 border-white livery-skew-reverse overflow-hidden sticker-shadow">
          <img 
            src={article.featuredImage} 
            alt={article.title} 
            className="w-full h-auto grayscale-0 brightness-75 hover:brightness-100 transition-all duration-700 livery-skew"
          />
        </div>

        <div className="prose prose-invert prose-orange max-w-none">
          <p className="text-xl md:text-2xl font-black italic uppercase leading-tight mb-8 text-orange-400">
            {article.excerpt}
          </p>
          
          <div className="space-y-6 text-lg md:text-xl text-white/80 leading-relaxed font-medium">
            {article.content.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        {article.yeaNaTake && <YeaNaTake text={article.yeaNaTake} />}

        <div className="mt-12 p-8 bg-zinc-900 border-4 border-white livery-skew">
          <h3 className="text-3xl mb-4 italic">SHARE THIS HEAT</h3>
          <div className="flex gap-4">
            {['FACEBOOK', 'X / TWITTER', 'WHATSAPP', 'EMAIL'].map(platform => (
              <button 
                key={platform}
                className="bg-black border-2 border-orange-600 px-4 py-2 text-xs font-black hover:bg-orange-600 hover:text-black transition-colors livery-skew"
              >
                {platform}
              </button>
            ))}
          </div>
        </div>
      </article>

      <div className="mt-16 border-t-8 border-orange-600 pt-8">
        <h2 className="text-4xl mb-8">KEEP READING</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mock Related Posts */}
          <div className="bg-black border-2 border-white/20 p-4 hover:border-orange-500 cursor-pointer transition-colors group">
            <h4 className="text-lg text-white group-hover:text-orange-500 uppercase font-black">Another Story About Something Sick &rarr;</h4>
          </div>
          <div className="bg-black border-2 border-white/20 p-4 hover:border-orange-500 cursor-pointer transition-colors group">
            <h4 className="text-lg text-white group-hover:text-orange-500 uppercase font-black">World's Most Expensive Pie Review &rarr;</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;
