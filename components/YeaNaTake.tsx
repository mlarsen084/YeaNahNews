
import React from 'react';

interface YeaNaTakeProps {
  text: string;
}

const YeaNaTake: React.FC<YeaNaTakeProps> = ({ text }) => {
  return (
    <div className="relative my-12 group">
      <div className="absolute inset-0 bg-white livery-skew border-4 border-orange-600 -rotate-1 translate-x-2 translate-y-2"></div>
      <div className="relative p-8 bg-black border-4 border-white livery-skew flex flex-col md:flex-row items-center gap-6 sticker-shadow">
        <div className="bg-orange-600 text-black font-black px-6 py-3 brand-font text-3xl livery-skew rotate-2 border-4 border-black shadow-lg">
          YEAH NAH TAKE
        </div>
        <p className="text-white font-black text-xl md:text-2xl uppercase italic leading-tight">
          {text}
        </p>
      </div>
    </div>
  );
};

export default YeaNaTake;
