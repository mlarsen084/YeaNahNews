
import React, { useState, useEffect } from 'react';
import Home from './components/Home';
import ArticlePage from './components/ArticlePage';
import Ticker from './components/Ticker';
import { ARTICLES } from './data/articles';

const App: React.FC = () => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const selectedArticle = ARTICLES.find(a => a.id === selectedArticleId);

  // Update document title for SEO on navigation
  useEffect(() => {
    if (selectedArticle) {
      document.title = `${selectedArticle.title} | YeahNahNews.com`;
    } else {
      document.title = 'Yeah Nah News | New Zealand\'s Hardest Hitting Content';
    }
  }, [selectedArticle]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Warning Strip */}
      <div className="bg-yellow-400 h-2 w-full flex overflow-hidden">
        {[...Array(40)].map((_, i) => (
          <div key={i} className="flex-shrink-0 w-8 h-full bg-black -skew-x-[45deg] mx-2"></div>
        ))}
      </div>

      <Ticker />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b-4 border-orange-600 px-4 py-4 md:py-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div 
            className="cursor-pointer group"
            onClick={() => setSelectedArticleId(null)}
          >
            <div className="flex flex-col items-center md:items-start">
               <div className="relative">
                  <span className="text-5xl md:text-7xl text-orange-600 italic font-black livery-skew inline-block stroke-white stroke-2">YEAH NAH</span>
                  <div className="absolute -bottom-2 -right-12 bg-white text-black text-2xl px-2 livery-skew border-2 border-orange-600 rotate-3 font-black">NEWS.COM</div>
               </div>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-4 md:gap-8 font-black uppercase text-sm md:text-base tracking-tighter italic">
            {['SPORT', 'TECH', 'CARS', 'NZ', 'WORLD', 'CULTURE', 'POLITICS', 'TOTAL PISS-TAKE'].map(cat => (
              <a 
                key={cat} 
                href="#" 
                className={`hover:text-orange-600 transition-colors border-b-2 border-transparent hover:border-orange-600 px-1 ${cat === 'TOTAL PISS-TAKE' ? 'text-red-500' : ''}`}
                onClick={(e) => { e.preventDefault(); setSelectedArticleId(null); }}
              >
                {cat}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
             <button className="bg-orange-600 text-black px-6 py-2 livery-skew font-black hover:scale-110 transition-transform brand-font border-2 border-white">
                SUBMIT A TIP
             </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {selectedArticle ? (
          <ArticlePage 
            article={selectedArticle} 
            onBack={() => setSelectedArticleId(null)} 
          />
        ) : (
          <Home onSelectArticle={setSelectedArticleId} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black border-t-8 border-orange-600 mt-20 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
               <h4 className="text-4xl text-orange-600 mb-6 italic">ABOUT YEAH NAH</h4>
               <p className="text-white/60 font-bold uppercase italic text-sm leading-relaxed max-w-lg">
                  YEAH NAH NEWS.COM IS THE DIGITAL FRONT PAGE FOR KIWI BATTLERS. WE POST THE COOL STUFF, THE FAST STUFF, AND THE ABSOLUTELY COOKED STUFF. 
                  FACTS ARE FIRST, JOKES ARE MANDATORY, AND OPINIONS ARE LABELLED. WE ARE THE ANTI-CORPORATE MEDIA.
               </p>
            </div>
            <div>
               <h4 className="text-4xl text-orange-600 mb-6 italic">FOLLOW THE GRIND</h4>
               <div className="flex gap-4 mb-8">
                  {['FB', 'IG', 'X', 'YT', 'TT'].map(soc => (
                    <div key={soc} className="w-12 h-12 bg-white text-black flex items-center justify-center font-black livery-skew hover:bg-orange-600 cursor-pointer transition-colors border-4 border-black">
                      {soc}
                    </div>
                  ))}
               </div>
               <div className="mt-8">
                  <p className="text-xs text-white/40 uppercase font-black">SUBSCRIBE TO OUR DAILY BURNOUT NEWSLETTER</p>
                  <div className="flex mt-2">
                     <input type="text" placeholder="YOUR EMAIL" className="bg-zinc-900 border-2 border-white/20 p-2 flex-grow text-white outline-none focus:border-orange-600 livery-skew" />
                     <button className="bg-white text-black font-black px-4 livery-skew -ml-2 hover:bg-orange-600 transition-colors">JOIN</button>
                  </div>
               </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-white/40 font-black tracking-[0.2em]">
            <p>&copy; 2026 YEAHNAHNEWS.COM - ALL RIGHTS RESERVED. BUILT IN NZ.</p>
            <nav className="flex gap-4 mt-4 md:mt-0">
               <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
               <a href="#" className="hover:text-white transition-colors">EDITORIAL STANCE</a>
               <a href="#" className="hover:text-white transition-colors">ADVERTISE</a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
