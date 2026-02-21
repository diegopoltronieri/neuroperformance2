import React, { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer: React.FC = () => {
  const calculateTimeLeft = (): TimeLeft => {
    // Data Alvo: 08 de Março de 2026 às 09:00 (Horário de Brasília - UTC-3)
    // Para converter 09:00 BRT para UTC, somamos 3 horas = 12:00 UTC
    // Date.UTC(ano, mês_indexado_0, dia, hora, min, seg) -> Mês 2 é Março
    const targetTimestamp = Date.UTC(2026, 2, 8, 12, 0, 0);
    const now = Date.now();
    const difference = targetTimestamp - now;
    
    let timeLeft: TimeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    // Atualiza imediatamente ao montar
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center bg-black/60 backdrop-blur-md border border-gold-500/20 p-3 md:p-4 rounded-lg min-w-[70px] md:min-w-[90px] shadow-[0_0_15px_rgba(197,160,40,0.1)]">
      <span className="text-2xl md:text-4xl font-black text-white tabular-nums font-mono">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-[10px] md:text-xs text-gold-500 font-bold uppercase tracking-widest mt-1">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex gap-3 md:gap-4 justify-center py-6 animate-fade-in">
      <TimeUnit value={timeLeft.days} label="Dias" />
      <TimeUnit value={timeLeft.hours} label="Horas" />
      <TimeUnit value={timeLeft.minutes} label="Min" />
      <TimeUnit value={timeLeft.seconds} label="Seg" />
    </div>
  );
};

export default CountdownTimer;