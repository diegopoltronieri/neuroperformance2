import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQS } from '../constants';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-brand-darker">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold text-center text-white mb-12">Perguntas Frequentes</h2>
        
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div key={index} className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
              <button 
                className="w-full flex justify-between items-center p-6 text-left hover:bg-neutral-800 transition-colors"
                onClick={() => toggle(index)}
              >
                <span className="font-semibold text-white text-lg pr-4">{faq.question}</span>
                {openIndex === index ? <ChevronUp className="text-gold-500 shrink-0" /> : <ChevronDown className="text-gray-500 shrink-0" />}
              </button>
              
              <div 
                className={`transition-all duration-300 overflow-hidden ${openIndex === index ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-gray-400 border-t border-neutral-800 mt-2 whitespace-pre-line leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;