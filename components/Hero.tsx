import React from 'react';
import Button from './Button';
import { ChevronDown, Users, Target } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-deep">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Neural Network Abstract Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-950/20 blur-[150px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gold-600/10 blur-[150px] animate-pulse-slow" style={{animationDelay: '2s'}}></div>
        
        {/* Grid */}
        <div className="absolute inset-0 bg-neural-grid opacity-20"></div>
        
        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-brand-deep/90 to-brand-deep z-0"></div>
      </div>

      <div className="container mx-auto px-4 z-20 text-center flex flex-col items-center pt-32 relative">
        
        {/* Badge Premium */}
        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-gold-500/30 bg-gold-500/10 backdrop-blur-md mb-8 animate-fade-in shadow-[0_0_15px_rgba(197,160,40,0.15)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
          </span>
          <span className="text-gold-400 font-bold tracking-[0.2em] text-[10px] md:text-xs uppercase font-sans">
            Imersão Presencial • Neurociência
          </span>
        </div>

        {/* HEADLINE - High Conversion Strategy */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-[1.1] max-w-5xl uppercase tracking-tighter relative drop-shadow-2xl">
          Se você continuar assim, <span className="text-gray-400">nada muda.</span> <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300">
            Decida quem você vai ser.
          </span>
        </h1>
        
        {/* SUBHEADLINE - Clarity & Benefit */}
        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl leading-relaxed font-light">
          Descubra a <strong className="text-white">Imersão Presencial em Neurociência para Alta Performance</strong> e desbloqueie seu potencial ilimitado.
        </p>

        {/* FEATURE PILLS (No Countdown, just details) */}
         <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur flex items-center gap-3">
                <Target className="text-gold-500" size={20} />
                <div className="text-left">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest">Formato</p>
                    <p className="text-white font-bold leading-none">Imersão Presencial</p>
                </div>
            </div>
            <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur flex items-center gap-3">
                <Users className="text-gold-500" size={20} />
                <div className="text-left">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest">Exclusividade</p>
                    <p className="text-white font-bold leading-none">Apenas 10 Pessoas</p>
                </div>
            </div>
         </div>

        <div className="flex flex-col md:flex-row gap-6 w-full justify-center max-w-xl mb-20">
          <a 
            href="#inscricao" 
            className="w-full relative group transform hover:scale-[1.02] transition-transform duration-300"
          >
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gold-500 blur opacity-30 group-hover:opacity-60 transition duration-300"></div>
            
            <Button fullWidth className="md:text-xl py-6 relative !bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 !text-black !font-black !border-0 shadow-xl">
                <span className="relative z-10 flex items-center justify-center gap-3 tracking-wide">
                    👉 EU ESCOLHO DECIDIR DIFERENTE
                </span>
            </Button>
          </a>
        </div>
        
        <div className="absolute bottom-8 animate-bounce text-white/20 hover:text-gold-500 transition-colors cursor-pointer">
          <ChevronDown size={32} />
        </div>
      </div>
    </section>
  );
};

export default Hero;