import React from 'react';

const TopBanner: React.FC = () => {
  const content = (
    <>
      <span className="mx-4">SATISFAÇÃO TOTAL OU SEU DINHEIRO DE VOLTA</span>
      <span className="mx-4 text-black">•</span>
      <span className="mx-4">SATISFAÇÃO TOTAL OU SEU DINHEIRO DE VOLTA</span>
      <span className="mx-4 text-black">•</span>
      <span className="mx-4">SATISFAÇÃO TOTAL OU SEU DINHEIRO DE VOLTA</span>
      <span className="mx-4 text-black">•</span>
      <span className="mx-4">SATISFAÇÃO TOTAL OU SEU DINHEIRO DE VOLTA</span>
      <span className="mx-4 text-black">•</span>
    </>
  );

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-[#cc0000] text-white h-9 flex items-center overflow-hidden border-b border-red-800 shadow-md font-bold uppercase tracking-widest text-[10px] md:text-xs">
      {/* O container precisa ter largura suficiente para acomodar o texto duplicado */}
      <div className="flex animate-marquee whitespace-nowrap">
        {/* Renderiza o conteúdo várias vezes para garantir o loop sem buracos */}
        <div className="flex items-center shrink-0">
            {content}
        </div>
        <div className="flex items-center shrink-0">
            {content}
        </div>
        <div className="flex items-center shrink-0">
            {content}
        </div>
        <div className="flex items-center shrink-0">
            {content}
        </div>
      </div>
    </div>
  );
};

export default TopBanner;