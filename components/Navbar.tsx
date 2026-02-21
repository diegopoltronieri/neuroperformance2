import React, { useState, useEffect } from 'react';
import Button from './Button';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-9 left-0 w-full z-40 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-lg border-b border-gold-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        
        <div className="flex items-center gap-2">
            <div className={`w-2 h-8 bg-gold-500 transform skew-x-[-20deg] ${scrolled ? 'opacity-100' : 'opacity-80'}`}></div>
            <div className="text-lg md:text-2xl font-black text-white tracking-tighter uppercase italic leading-none">
            Neuro<span className="text-gold-500 text-neon">Performance</span>
            </div>
        </div>

        <div className="hidden lg:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">
          {['A Imersão', 'Conteúdo', 'Mentor', 'Próximas Edições', 'Investimento'].map((item, index) => {
              const hrefs = ['#beneficios', '#modulos', '#instrutor', '#edicoes', '#inscricao'];
              return (
                <a key={index} href={hrefs[index]} className="relative group overflow-hidden py-1">
                    <span className="relative z-10 group-hover:text-white transition-colors duration-300">{item}</span>
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-500 transform translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></span>
                </a>
              )
          })}
        </div>

        <div>
          <a 
            href="https://wa.me/5527999255780?text=Ol%C3%A1!%20Quero%20garantir%20minha%20vaga." 
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className={`text-[10px] md:text-xs px-5 py-2 !font-black !border ${scrolled ? 'bg-gold-500/10' : ''} hover:bg-gold-500 hover:text-black`}>
                GARANTIR VAGA
            </Button>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;