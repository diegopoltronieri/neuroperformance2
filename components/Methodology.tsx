import React from 'react';

const Methodology: React.FC = () => {
  const areas = [
    "Neurociência",
    "Programação Neurolinguística",
    "Psicologia Positiva",
    "Antropologia",
    "Administração"
  ];

  return (
    <section className="py-20 bg-[#050505] border-t border-white/5">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-2xl font-bold text-gray-500 mb-8 uppercase tracking-widest">
          Base Científica
        </h2>
        
        <div className="flex flex-wrap justify-center gap-4 opacity-70">
          {areas.map((area, index) => (
            <span key={index} className="px-4 py-2 border border-white/10 rounded text-gray-400 text-sm">
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methodology;