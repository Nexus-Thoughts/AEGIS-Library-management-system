
import React from 'react';
import { Star, Info, Loader2 } from 'lucide-react';

interface BookInfoDisplayProps {
  result: any;
  image?: string | null;
  isAnalyzing: boolean;
}

export const BookInfoDisplay: React.FC<BookInfoDisplayProps> = ({ result, image, isAnalyzing }) => {
  if (isAnalyzing) {
    return (
      <div className="h-64 flex flex-col items-center justify-center text-center">
        <Loader2 className="w-10 h-10 animate-spin text-[#EAB2A0] mb-4" />
        <p className="text-[#EAB2A0] font-black uppercase tracking-widest text-xs">Deep Analyzing Artifact...</p>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
      <div className="flex gap-6 flex-col md:flex-row">
        {image && (
          <div className="w-full md:w-1/3 aspect-[3/4] bg-white/5 rounded-2xl overflow-hidden border border-white/10 shrink-0">
            <img src={image} alt="Book cover" className="w-full h-full object-cover" />
          </div>
        )}
        <div className="flex-1">
          <div className="mb-4">
            <h3 className="text-2xl font-black text-white">{result.title}</h3>
            <div className="flex items-center gap-1 mt-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.floor(result.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-white/10'}`} />
              ))}
              <span className="text-xs font-bold text-white/40 ml-2">{result.rating}/5</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 mb-4">
            <p className="text-[10px] font-black text-[#EAB2A0] uppercase tracking-widest mb-2 flex items-center gap-1">
              <Info className="w-3 h-3" /> Summary
            </p>
            <p className="text-sm text-white/80 leading-relaxed">{result.summary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl glass-base border border-white/5">
              <p className="text-[10px] font-black text-[#A76F6F] uppercase tracking-widest mb-2">Preface Highlights</p>
              <p className="text-xs text-white/60 italic leading-relaxed">{result.preface}</p>
            </div>
            <div className="p-4 rounded-2xl glass-base border border-white/5">
              <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest mb-2">Critical Review</p>
              <p className="text-xs text-white/60 leading-relaxed">{result.review}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
