import React from 'react';
import { MODULES } from '../constants';
import Button from './Button';

const Modules: React.FC = () => {
  return (
    <section id="modulos" className="py-24 bg-brand-deep relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <span className="text-gold-500 font-mono text-xs tracking-widest uppercase mb-4 block">O que acontece nesse dia?</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">
            Neste único dia <span className="text-gradient-gold text-neon">você vai</span>:
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg font-light">
            Não é sobre sair animado. É sobre sair alinhado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {MODULES.map((module, index) => (
            <div key={index} className="group relative bg-[#121212] border border-white/5 hover:border-gold-500/30 transition-all duration-500 p-8 md:p-12 overflow-hidden">
              
              {/* Huge Number on the Right Side */}
              <div className="absolute -top-6 right-0 text-[180px] leading-none font-black text-[#1a1a1a] group-hover:text-gold-500/5 transition-colors select-none pointer-events-none z-0 tracking-tighter font-sans">
                {index + 1}
              </div>

              <div className="relative z-10 flex flex-col h-full">
                {/* Icon Box */}
                <div className="w-16 h-16 border border-gold-500/40 bg-black flex items-center justify-center mb-8 text-gold-500 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:border-gold-500 transition-colors duration-300">
                  <div className="transform group-hover:scale-110 transition-transform duration-300">
                    {module.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-gold-400 transition-colors">
                  {module.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed font-medium text-sm md:text-base max-w-sm">
                  {module.description}
                </p>
              </div>
              
              {/* Bottom Line Accent on Hover */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-gold-500 to-gold-300 group-hover:w-full transition-all duration-700 ease-out"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <a href="#inscricao">
              <Button variant="outline" className="px-12 py-4 border-white/20 hover:border-gold-500 text-white hover:text-gold-500">
                👉 EU ASSUMO ESSA DECISÃO
              </Button>
            </a>
        </div>
      </div>
    </section>
  );
};

export default Modules;