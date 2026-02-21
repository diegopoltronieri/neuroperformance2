import React from 'react';
import { Calendar, MapPin, ArrowRight, Clock } from 'lucide-react';
import CountdownTimer from './CountdownTimer';

const Editions: React.FC = () => {
  const whatsappNumber = "5527999255780";

  const editions = [
    { 
      id: 11,
      date: "08 DE MARÇO", 
      msg: "Turma 11 (08/03/2026)",
      time: "09h",
      status: "open"
    },
    { 
      id: 12,
      date: "05 DE ABRIL", 
      msg: "Turma 12 (05/04/2026)",
      time: "09h",
      status: "future"
    },
    { 
      id: 13,
      date: "03 DE MAIO", 
      msg: "Turma 13 (03/05/2026)",
      time: "09h",
      status: "future"
    }
  ];

  return (
    <section id="edicoes" className="py-24 bg-brand-deep border-t border-white/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      <div className="absolute bottom-0 left-1/2 w-[600px] h-[600px] bg-gold-600/5 rounded-full blur-[120px] -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        
        {/* Header Block with Title & Countdown */}
        <div className="text-center mb-16">
            <div className="mb-8">
                <span className="text-gold-500 font-mono text-xs tracking-[0.3em] uppercase mb-4 block">
                    Agenda Oficial 2026
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-2">
                    Neurociência para <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300">Alta Performance</span>
                </h2>
                <p className="text-gray-400 text-sm md:text-base uppercase tracking-widest font-medium">
                    Baseado no Best-Seller <span className="text-white border-b border-gold-500/50">O Poder da Ação</span>
                </p>
            </div>

            {/* Countdown for Turma 11 */}
            <div className="mb-12 bg-white/5 border border-white/10 rounded-2xl p-6 max-w-3xl mx-auto backdrop-blur-sm">
                <p className="text-center text-gold-500 text-xs font-bold uppercase tracking-[0.2em] mb-2 flex items-center justify-center gap-2">
                    <Clock size={14} /> Contagem Regressiva • Turma 11 (08/03/2026 - 09h)
                </p>
                <CountdownTimer />
            </div>

            <div className="flex items-center justify-center gap-4 text-gray-400 uppercase tracking-widest text-xs md:text-sm">
                <span className="flex items-center gap-2"><MapPin size={14} className="text-gold-500"/> Jacaraípe – Serra/ES</span>
                <span className="hidden md:inline">•</span>
                <span className="flex items-center gap-2">Início às 09h</span>
            </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {editions.map((edition) => (
            <div key={edition.id} className="group relative">
               {/* Hover Glow */}
               <div className="absolute inset-0 bg-gold-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
              
               <div className="relative h-full p-8 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 group-hover:border-gold-500/50 transition-all duration-300 flex flex-col items-center text-center overflow-hidden">
                    
                    {/* Decorative corners */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white/20 rounded-tl-lg group-hover:border-gold-500/50 transition-colors"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-white/20 rounded-br-lg group-hover:border-gold-500/50 transition-colors"></div>

                    {/* Turma Label */}
                    <div className="absolute top-4 right-4">
                        <span className="text-[10px] font-black uppercase tracking-widest bg-white/10 text-white px-2 py-1 rounded border border-white/5 group-hover:bg-gold-500 group-hover:text-black transition-colors">
                            Turma {edition.id}
                        </span>
                    </div>

                    <Calendar className="w-10 h-10 text-gold-500 mb-6 group-hover:scale-110 transition-transform drop-shadow-[0_0_8px_rgba(197,160,40,0.5)]" />
                    
                    <h3 className="text-3xl font-black text-white uppercase mb-2 leading-none tracking-tight">
                        {edition.date}
                    </h3>
                    <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mb-6">
                        Início às {edition.time}
                    </p>
                    
                    <a 
                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Olá! Quero garantir minha vaga na ${edition.msg}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full mt-auto"
                    >
                        <button className="w-full py-4 px-6 rounded bg-gradient-to-r from-gray-100 to-white text-black font-black uppercase tracking-wider text-xs flex items-center justify-center gap-2 hover:from-gold-400 hover:to-gold-500 transition-all shadow-lg transform group-hover:-translate-y-1">
                        QUERO MINHA VAGA
                        <ArrowRight size={14} />
                        </button>
                    </a>
               </div>
            </div>
          ))}
        </div>

        <div className="text-center">
            <p className="inline-block px-6 py-3 bg-red-900/10 border border-red-500/20 rounded-full text-red-400 text-xs uppercase tracking-[0.2em] font-bold animate-pulse">
                ⚠ Apenas 10 vagas por turma
            </p>
        </div>

      </div>
    </section>
  );
};

export default Editions;