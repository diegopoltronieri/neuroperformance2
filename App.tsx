import React from 'react';
import Navbar from './components/Navbar';
import TopBanner from './components/TopBanner';
import Hero from './components/Hero';
import Modules from './components/Modules';
import Instructor from './components/Instructor';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Methodology from './components/Methodology';
import TargetAudience from './components/TargetAudience';
import Editions from './components/Editions';
import Button from './components/Button';
import { AlertTriangle } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-brand-deep text-white selection:bg-gold-500 selection:text-black font-sans overflow-x-hidden">
      <TopBanner />
      <Navbar />
      
      {/* 1. HERO BLOCK */}
      <Hero />
      
      {/* 2. O GANCHO (VOCÊ JÁ SABE) - Estilo Dark Premium */}
      <section className="py-24 px-4 bg-brand-deep relative overflow-hidden">
        <div className="absolute inset-0 bg-neural-grid opacity-10"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight uppercase tracking-tight">
            Você já sabe o que <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-200">precisa fazer</span>.
          </h2>
          
          <div className="space-y-6 text-xl md:text-2xl text-gray-300 font-light leading-relaxed mb-12 max-w-3xl mx-auto">
            <p className="border-l-4 border-gold-500 pl-6 text-left">Sabe que está <strong className="text-white">adiando decisões</strong>.</p>
            <p className="border-l-4 border-gold-500 pl-6 text-left">Sabe que está <strong className="text-white">abaixo do seu potencial</strong>.</p>
            <p className="border-l-4 border-gold-500 pl-6 text-left">Sabe que está <strong className="text-white">repetindo padrões</strong>.</p>
            
            <div className="mt-12 p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm shadow-2xl">
                <p className="text-white font-medium text-lg md:text-2xl">
                    O que falta não é informação. <br/> 
                    <span className="text-gold-400 font-black text-3xl md:text-4xl uppercase tracking-widest mt-2 block shadow-gold">É DIREÇÃO.</span>
                </p>
                <p className="mt-4 text-gray-400 text-sm uppercase tracking-widest">E direção exige responsabilidade.</p>
            </div>
          </div>
          
          <a href="#inscricao">
            <Button className="mx-auto !bg-white !text-black hover:!bg-gold-500 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              👉 Chega de adiar. Eu entro.
            </Button>
          </a>
        </div>
      </section>

      {/* 3. O CUSTO INVISÍVEL - Estilo Alerta / Impacto (STRATEGY APPLIED) */}
      <section className="py-24 px-4 bg-brand-black border-y border-white/10 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <div className="w-16 h-16 bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
             <AlertTriangle className="text-red-500" size={32} />
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-white mb-10 uppercase">
            Continuar igual <span className="text-red-500 decoration-red-900/50 underline decoration-4 underline-offset-8">custa caro</span>.
          </h2>
          
          {/* Perguntas Provocativas da Estratégia */}
          <div className="mb-12 space-y-4">
             <p className="text-xl md:text-2xl text-gray-300 font-light italic">
               "Cansado de adiar seus sonhos e metas mais ousadas?"
             </p>
             <p className="text-xl md:text-2xl text-white font-bold">
               "Até quando você vai esperar pela transformação que você sabe que merece?"
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
             {['Energia e Vitalidade', 'Relacionamentos', 'Crescimento Real', 'Oportunidades Perdidas'].map((item, i) => (
                 <div key={i} className="group bg-[#0a0a0a] border border-red-900/30 p-6 rounded-xl hover:border-red-500/50 transition-all duration-300">
                    <p className="text-red-500/50 font-black text-xs uppercase tracking-[0.2em] mb-2">Perda #{i+1}</p>
                    <p className="text-xl text-white font-bold">{item}</p>
                 </div>
             ))}
          </div>
          
          <div className="inline-block relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-900 to-red-600 blur opacity-20"></div>
              <p className="relative bg-black border border-red-900/50 px-8 py-4 rounded text-xl text-gray-300 font-light">
                O arrependimento de não agir é o único custo que você não consegue recuperar.
              </p>
          </div>
        </div>
      </section>

      {/* 4. O QUE ACONTECE (MODULES) */}
      <Modules />

      {/* 5. PARA QUEM É */}
      <TargetAudience />

      {/* 6. AUTORIDADE */}
      <Instructor />

      {/* 7. PROVA SOCIAL */}
      <Testimonials />

      {/* 8. TURMAS */}
      <Editions />

      {/* 9. INVESTIMENTO & 10. GARANTIA */}
      <Pricing />

      {/* 11. BLOCO FINAL */}
      <section className="py-32 px-4 bg-brand-deep text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gold-600/5"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent"></div>

        <div className="container mx-auto max-w-3xl relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 uppercase tracking-tighter leading-none">
            A decisão não é financeira. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 filter drop-shadow-[0_0_10px_rgba(197,160,40,0.5)]">
                É PESSOAL.
            </span>
          </h2>
          <p className="text-2xl text-gray-300 mb-12 font-light max-w-2xl mx-auto">
            Você pode continuar buscando mais conteúdo.<br/>
            Ou pode decidir que esse será o dia que muda sua direção.
          </p>
          <a href="#inscricao">
            <Button className="mx-auto py-6 px-12 text-xl shadow-2xl shadow-gold-900/20">
              👉 Eu escolho minha nova direção
            </Button>
          </a>
        </div>
      </section>

      <Methodology />
      <FAQ />
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;