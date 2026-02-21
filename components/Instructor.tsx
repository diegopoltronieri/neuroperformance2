import React from 'react';

const Instructor: React.FC = () => {
  return (
    <section className="py-24 bg-white text-black relative overflow-hidden">
      {/* Background Element */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-neutral-100 skew-x-12 translate-x-32 z-0 hidden lg:block"></div>

      <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
        
        <div className="mb-10">
            <h2 className="text-4xl md:text-6xl font-black uppercase leading-none mb-2">
               Diego <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 to-gold-400">Poltronieri</span>
             </h2>
             <p className="text-xl md:text-2xl text-gray-600 font-bold uppercase tracking-wide">
               Neurocientista e Especialista em Performance
             </p>
        </div>
          
        <div className="text-lg md:text-xl text-gray-800 font-medium leading-relaxed max-w-2xl mx-auto space-y-6 border-l-4 border-gold-500 pl-8 text-left">
             <p>
               Mais de 10 anos treinando líderes, empresários e servidores públicos.
             </p>
             <p>
               Docente da ESESP. <br/>
               Fundador do Instituto Diego Poltronieri.
             </p>
        </div>

        <div className="mt-12 inline-block relative group cursor-default">
            <div className="absolute -inset-1 bg-black blur opacity-10 group-hover:opacity-20 transition duration-300"></div>
            <p className="relative bg-black text-white px-8 py-4 font-black uppercase tracking-[0.2em] text-sm md:text-base shadow-xl">
                Aqui não tem espetáculo. Tem método.
            </p>
        </div>
      </div>
    </section>
  );
};

export default Instructor;