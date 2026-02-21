import { GoogleGenAI } from "@google/genai";
import { COURSE_DETAILS } from '../constants';

const SYSTEM_INSTRUCTION = `
Você é o Consultor Especialista em Neurociência e Alta Performance.
Sua missão é explicar como a imersão utiliza a ciência para desbloquear resultados.
Use as informações abaixo como base.
Seja racional, objetivo, mas inspirador. Use termos como "reprogramação neural", "foco", "sinapses", "performance".
Enfatize a exclusividade de apenas 10 vagas.
Sempre termine convidando para a aplicação/inscrição.

CONTEXTO DA IMERSÃO:
${COURSE_DETAILS}
`;

export const sendMessageToGemini = async (userMessage: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API Key not found inside geminiService");
      return "Desculpe, meu sistema neural está reiniciando (Chave de API não configurada). Mas garanto que esta imersão é a chave para seus resultados.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "Desculpe, não consegui processar sua resposta agora.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Ocorreu um erro ao conectar com o consultor virtual. Por favor, tente novamente mais tarde.";
  }
};