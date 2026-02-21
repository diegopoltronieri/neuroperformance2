import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "py-4 px-8 rounded font-black uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2 relative overflow-hidden group border border-transparent";
  
  const variants = {
    primary: "bg-gradient-to-r from-gold-400 to-gold-600 text-black hover:shadow-[0_0_25px_rgba(197,160,40,0.6)]",
    secondary: "bg-white text-black hover:bg-gray-200",
    outline: "bg-transparent !border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-black"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12 ease-in-out"></div>
      )}
    </button>
  );
};

export default Button;