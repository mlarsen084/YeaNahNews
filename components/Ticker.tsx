
import React from 'react';

const Ticker: React.FC = () => {
  const news = [
    "BREAKING: LOCAL PIE SHOP RUNS OUT OF STEAK & CHEESE",
    "SPORT: SVG SEEN DOING BURNOUTS IN A TRACTOR",
    "TECH: NOBODY STILL KNOWS WHAT THE BLOCKCHAIN IS",
    "WEATHER: BLOODY COLD IN SOUTHLAND AS USUAL",
    "CARS: 1998 HILUX STILL RUNNING AFTER 1 MILLION KMS",
  ];

  return (
    <div className="bg-orange-600 border-y-2 border-black py-1 overflow-hidden whitespace-nowrap">
      <div className="inline-block animate-marquee uppercase font-black text-sm tracking-widest text-black">
        {news.map((item, i) => (
          <span key={i} className="mx-8">
            • {item}
          </span>
        ))}
        {/* Duplicate for seamless loop */}
        {news.map((item, i) => (
          <span key={`dup-${i}`} className="mx-8">
            • {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Ticker;
