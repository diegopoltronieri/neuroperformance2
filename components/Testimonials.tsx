import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#0a0a0a] border-t border-white/5 relative">
      <div className="absolute inset-0 bg-neural-grid opacity-5"></div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <h2 className="text-3xl font-black text-center text-white mb-16 uppercase tracking-tight">
          Decisões <span className="text-gold-500">Reais</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-[#050505] p-8 border border-white/10 hover:border-gold-500/30 transition-all duration-300 group">
              <Quote className="text-gold-500 w-8 h-8 mb-6 opacity-50 group-hover:opacity-100 transition-opacity" />
              <p className="text-lg text-gray-300 font-medium leading-relaxed mb-8 italic">"{t.content}"</p>
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-gold-500">
                    {t.name.charAt(0)}
                 </div>
                 <div>
                    <h4 className="font-bold text-white uppercase text-sm tracking-wide">{t.name}</h4>
                    <p className="text-xs text-gray-500 uppercase mt-1">{t.role}</p>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;