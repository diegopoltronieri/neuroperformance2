import React from 'react';
import { Target, Zap, Brain, Map } from 'lucide-react';
import { FAQItem, ModuleInfo, Testimonial } from './types';

export const COURSE_DETAILS = `
Nome do Curso: Neurociência para Alta Performance
Conceito: Um dia para redefinir sua direção. Imersão presencial baseada no método O Poder da Ação.
Estrutura: 10 horas. 10 pessoas. Zero plateia.
Instrutor: Diego Poltronieri (Neurocientista e Especialista em Performance).
Preço: R$ 297.
`;

export const MODULES: ModuleInfo[] = [
  {
    title: "Clareza Estratégica",
    description: "Definir o que realmente importa e eliminar ruído.",
    icon: <Target className="w-8 h-8" />
  },
  {
    title: "Inteligência Emocional Aplicada",
    description: "Entender como emoções dirigem decisões.",
    icon: <Brain className="w-8 h-8" />
  },
  {
    title: "Quebra de Padrão",
    description: "Identificar o ciclo que se repete há anos.",
    icon: <Zap className="w-8 h-8" />
  },
  {
    title: "Plano de Direção",
    description: "Sair com decisões práticas e executáveis.",
    icon: <Map className="w-8 h-8" />
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Ricardo S.",
    role: "Empresário",
    content: "Saí com decisões que vinha adiando há anos.",
    image: ""
  },
  {
    name: "Ana C.",
    role: "Executiva",
    content: "Foi desconfortável, mas necessário.",
    image: ""
  },
  {
    name: "Felipe O.",
    role: "Engenheiro",
    content: "Não foi motivação. Foi clareza.",
    image: ""
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Onde será o evento?",
    answer: "Em Jacaraípe – Serra/ES."
  },
  {
    question: "Qual o horário?",
    answer: "Das 9h às 19h. São 10 horas de imersão."
  },
  {
    question: "Tem certificado?",
    answer: "Sim, certificado oficial de participação."
  },
  {
    question: "Como funciona o pagamento?",
    answer: "À vista R$ 297 ou em até 12x no cartão."
  }
];