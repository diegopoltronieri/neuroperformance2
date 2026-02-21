import React from 'react';
import Button from './Button';
import { Check, ShieldCheck, Star } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="inscricao" className="py-24 bg-brand-deep relative overflow-hidden">
      {/* Background Texture - Leather/Carbon feel */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        <div className="max-w-xl mx-auto relative group perspective-1000">
            
            {/* Glow Behind Card */}
            <div className="absolute -inset-2 bg-gradient-to-b from-gold-500/20 to-purple-900/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition duration-1000"></div>
            
            {/* Main Card - VIP Black Card Style */}
            <div className="relative bg-[#0a0a0a] rounded-2xl border border-white/10 shadow-2xl flex flex-col justify-center overflow-hidden">
                
                {/* Header Strip - Gold */}
                <div className="bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 h-2 w-full"></div>
                
                {/* Premium Badge */}
                <div className="absolute top-6 right-6">
                    <div className="flex flex-col items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-neutral-800 to-black border border-gold-500/30 shadow-lg">
                        <Star className="text-gold-500 w-6 h-6 fill-gold-500" />
                        <span className="text-[8px] font-bold text-gold-300 uppercase mt-1">VIP</span>
                    </div>
                </div>

                <div className="p-10 lg:p-14">
                    <div className="text-center mb-10 relative z-10">
                        <div className="inline-block px-4 py-1 rounded border border-white/10 bg-white/5 mb-6">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300">Investimento Único</span>
                        </div>
                        
                        <div className="flex flex-col items-center justify-center gap-2">
                            <span className="text-gray-500 line-through text-xl font-medium">De R$ 997</span>
                            <div className="flex items-start justify-center w-full">
                                <span className="text-gold-500 text-3xl font-bold mt-4 mr-2">R$</span>
                                <span className="text-8xl md:text-9xl font-black tracking-tighter text-white drop-shadow-lg">
                                    297
                                </span>
                            </div>
                        </div>
                        <div className="mt-4">
                            <p className="text-white text-lg font-medium">12x de <span className="text-gold-400 font-bold">R$ 28,07</span></p>
                            <p className="text-gray-500 text-sm mt-1">ou R$ 297,00 à vista</p>
                        </div>
                    </div>

                    <div className="space-y-5 mb-12 border-t border-dashed border-white/10 pt-10 relative z-10">
                        {[
                            "Acesso direto ao Mentor",
                            "Kit Neuro-Performance",
                            "Certificado Oficial",
                            "Coffee Break",
                            "Networking Estratégico"
                        ].map((item, idx) => (
                             <div key={idx} className="flex items-start gap-4">
                                <div className="mt-1">
                                    <Check size={18} className="text-gold-500 drop-shadow-[0_0_5px_rgba(197,160,40,0.8)]" strokeWidth={3} />
                                </div>
                                <span className="text-gray-200 font-medium text-base md:text-lg">{item}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mb-8 text-center bg-white/5 p-4 rounded border border-white/5">
                        <p className="text-white font-bold uppercase tracking-widest text-xs mb-1">O valor não é pelo dia.</p>
                        <p className="text-gold-500 text-xs">É pela direção que você define nele.</p>
                    </div>

                    <a 
                        href="https://wa.me/5527999255780?text=Ol%C3%A1!%20Esse%20%C3%A9%20meu%20ponto%20de%20virada.%20Quero%20me%20inscrever." 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="relative z-10 block group/btn"
                    >
                        <Button fullWidth className="text-lg md:text-xl py-6 !bg-gradient-to-r from-white via-gray-200 to-gray-400 !text-black hover:!bg-white shadow-[0_5px_20px_rgba(255,255,255,0.2)] transform hover:-translate-y-1 transition-all duration-300">
                            👉 ESSE É MEU PONTO DE VIRADA
                        </Button>
                    </a>
                    
                    <div className="mt-8 pt-6 border-t border-white/5 flex flex-col items-center justify-center gap-3 text-center relative z-10">
                        <div className="w-12 h-12 rounded-full bg-green-900/20 border border-green-500/30 flex items-center justify-center mb-1">
                             <ShieldCheck size={24} className="text-green-500" />
                        </div>
                        <span className="text-gray-400 text-xs md:text-sm font-medium leading-relaxed max-w-xs">
                           Garantia Total: Se ao final do dia você sentir que não valeu, eu devolvo seu dinheiro. Sem burocracia.
                        </span>
                    </div>
                </div>
                
                {/* Metallic shine reflection */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/0 via-white/5 to-white/0 skew-x-12 pointer-events-none"></div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;