import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-neutral-900">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-6">
           <h4 className="text-2xl font-black text-white uppercase tracking-tighter">Neurociência <span className="text-gold-500">& Performance</span></h4>
        </div>
        <p className="text-gray-600 text-sm mb-8">
          Todos os direitos reservados.<br/>
          Evento oficial baseado no best-seller O Poder da Ação.
        </p>
        <div className="flex justify-center gap-6 text-sm text-gray-500 font-medium">
          <a href="#" className="hover:text-gold-500 transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-gold-500 transition-colors">Política de Privacidade</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;