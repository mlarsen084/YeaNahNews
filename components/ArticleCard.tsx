
import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onClick: (id: string) => void;
  size?: 'small' | 'large';
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick, size = 'small' }) => {
  const isLarge = size === 'large';

  return (
    <div 
      className={`group cursor-pointer relative overflow-hidden transition-transform hover:scale-[1.02] ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}`}
      onClick={() => onClick(article.id)}
    >
      {/* Decal Style Border */}
      <div className="absolute inset-0 border-2 border-white/20 group-hover:border-orange-500 transition-colors z-10 pointer-events-none"></div>
      
      {/* Category Badge */}
      <div className="absolute top-4 left-0 z-20 bg-orange-600 text-black font-black px-4 py-1 text-xs md:text-sm livery-skew brand-font border-y-2 border-r-2 border-black">
        {article.category}
      </div>

      <div className="relative h-full flex flex-col">
        <div className={`overflow-hidden relative ${isLarge ? 'h-64 md:h-[450px]' : 'h-48'}`}>
          <img 
            src={article.featuredImage} 
            alt={article.title} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        </div>

        <div className={`p-4 bg-black flex-grow flex flex-col justify-end border-t-4 border-orange-600`}>
          <h3 className={`${isLarge ? 'text-3xl md:text-5xl' : 'text-xl md:text-2xl'} text-white group-hover:text-orange-500 transition-colors mb-2 leading-none`}>
            {article.title}
          </h3>
          <p className="text-white/70 text-sm line-clamp-2 uppercase font-bold italic">
            {article.excerpt}
          </p>
          <div className="mt-4 flex items-center justify-between text-[10px] uppercase font-black tracking-widest text-orange-600 border-t border-white/10 pt-2">
            <span>BY {article.author}</span>
            <span>{article.date}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
