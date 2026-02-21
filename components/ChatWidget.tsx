import React from 'react';
import { MessageCircle } from 'lucide-react';

const ChatWidget: React.FC = () => {
  const phoneNumber = "5527999255780";
  const message = encodeURIComponent("Olá! Gostaria de tirar dúvidas sobre a Imersão Neurociência para Alta Performance.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all duration-300 transform hover:scale-110 flex items-center gap-3 group"
      >
        <MessageCircle size={28} className="animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-bold">
          Dúvidas? Falar no WhatsApp
        </span>
      </a>
    </div>
  );
};

export default ChatWidget;