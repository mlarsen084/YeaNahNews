
import React from 'react';
import { ARTICLES } from '../data/articles';
import ArticleCard from './ArticleCard';

interface HomeProps {
  onSelectArticle: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ onSelectArticle }) => {
  const featured = ARTICLES.find(a => a.isFeatured) || ARTICLES[0];
  const latest = ARTICLES.filter(a => a.id !== featured.id);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-12">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-10 w-2 bg-orange-600 livery-skew"></div>
          <h2 className="text-4xl text-white">FEATURED HEAT</h2>
        </div>
        <ArticleCard 
          article={featured} 
          onClick={onSelectArticle} 
          size="large" 
        />
      </section>

      {/* Grid Section */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6 border-b-4 border-white/10 pb-2">
          <div className="flex items-center gap-4">
            <div className="h-10 w-2 bg-orange-600 livery-skew"></div>
            <h2 className="text-4xl text-white">JUST DROPPED</h2>
          </div>
          <button className="bg-white text-black px-6 py-2 livery-skew font-black hover:bg-orange-600 transition-colors brand-font">
            VIEW ALL
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latest.map(article => (
            <ArticleCard 
              key={article.id} 
              article={article} 
              onClick={onSelectArticle} 
            />
          ))}
        </div>
      </section>

      {/* Total Piss-Take Section */}
      <section className="mb-12 bg-red-600 p-10 border-8 border-black livery-skew sticker-shadow">
        <div className="livery-skew-reverse">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-5xl md:text-7xl text-black font-black italic stroke-white stroke-2">TOTAL PISS-TAKE</h2>
            <div className="bg-black text-white px-4 py-2 text-xl font-black rotate-12">100% RAW</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ARTICLES.filter(a => a.category === 'TOTAL PISS-TAKE').map(article => (
              <div 
                key={article.id}
                className="bg-black p-6 border-4 border-white hover:bg-white hover:text-black transition-all cursor-pointer group"
                onClick={() => onSelectArticle(article.id)}
              >
                <h3 className="text-3xl mb-4">{article.title}</h3>
                <p className="opacity-70 group-hover:opacity-100 font-bold uppercase italic">{article.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture & Politics Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        <section className="border-4 border-white p-8 bg-zinc-900/50 backdrop-blur-sm">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-10 w-2 bg-pink-500 livery-skew"></div>
            <h2 className="text-4xl text-white">CULTURE</h2>
          </div>
          <div className="space-y-6">
            {ARTICLES.filter(a => a.category === 'CULTURE').map(article => (
              <div 
                key={article.id}
                className="bg-black border border-white/10 p-4 hover:border-pink-500 cursor-pointer group transition-all"
                onClick={() => onSelectArticle(article.id)}
              >
                <h3 className="text-xl text-white group-hover:text-pink-500">{article.title}</h3>
              </div>
            ))}
          </div>
        </section>

        <section className="p-8 bg-blue-900/20 border-r-8 border-blue-500 livery-skew">
          <div className="livery-skew-reverse">
            <h2 className="text-4xl text-blue-500 mb-6 italic">POLITICS</h2>
            <div className="space-y-4">
              {ARTICLES.filter(a => a.category === 'POLITICS').map(article => (
                <div 
                  key={article.id}
                  className="flex items-center gap-4 bg-black/80 p-4 border border-blue-500/30 hover:bg-blue-900 cursor-pointer transition-colors"
                  onClick={() => onSelectArticle(article.id)}
                >
                  <div className="text-3xl text-blue-500 font-black italic">!</div>
                  <h3 className="text-2xl text-white">{article.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
