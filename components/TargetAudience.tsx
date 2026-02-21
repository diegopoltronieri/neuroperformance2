import React from 'react';
import { X, Check } from 'lucide-react';

const TargetAudience: React.FC = () => {
  return (
    <section className="py-24 bg-[#080808] relative border-y border-white/5">
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">
            Para quem é?
            </h2>
            <p className="text-gray-400">Não é para quem quer conforto. É para quem quer direção.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Box NÃO É */}
            <div className="bg-red-950/10 border border-red-900/30 p-8 rounded-2xl backdrop-blur-sm relative overflow-hidden group hover:border-red-500/30 transition-colors">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-red-500/10 rounded-full blur-[40px]"></div>
                
                <h3 className="text-red-500 font-black uppercase tracking-widest mb-6 flex items-center gap-3 text-xl">
                    <div className="p-2 bg-red-500/10 rounded-full"><X size={20} /></div>
                    Não é para...
                </h3>
                <ul className="space-y-4 relative z-10">
                    <li className="flex items-start gap-3 text-gray-400 group-hover:text-red-200 transition-colors">
                        <span className="text-red-800 font-bold">•</span> Curiosos ou turistas de evento.
                    </li>
                    <li className="flex items-start gap-3 text-gray-400 group-hover:text-red-200 transition-colors">
                        <span className="text-red-800 font-bold">•</span> Quem busca entretenimento emocional.
                    </li>
                    <li className="flex items-start gap-3 text-gray-400 group-hover:text-red-200 transition-colors">
                        <span className="text-red-800 font-bold">•</span> Quem quer ouvir o que agrada.
                    </li>
                </ul>
            </div>

            {/* Box É PARA */}
            <div className="bg-green-950/10 border border-green-900/30 p-8 rounded-2xl backdrop-blur-sm relative overflow-hidden group hover:border-green-500/30 transition-colors">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-green-500/10 rounded-full blur-[40px]"></div>

                <h3 className="text-green-500 font-black uppercase tracking-widest mb-6 flex items-center gap-3 text-xl">
                    <div className="p-2 bg-green-500/10 rounded-full"><Check size={20} /></div>
                    É para...
                </h3>
                <ul className="space-y-4 relative z-10">
                    <li className="flex items-start gap-3 text-gray-300 font-medium group-hover:text-white transition-colors">
                        <span className="text-green-500 font-bold">•</span> Adultos que entenderam que o maior sabotador são eles mesmos.
                    </li>
                    <li className="flex items-start gap-3 text-gray-300 font-medium group-hover:text-white transition-colors">
                        <span className="text-green-500 font-bold">•</span> Quem busca direção prática e executável.
                    </li>
                    <li className="flex items-start gap-3 text-gray-300 font-medium group-hover:text-white transition-colors">
                        <span className="text-green-500 font-bold">•</span> Quem decide assumir responsabilidade radical.
                    </li>
                </ul>
            </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;