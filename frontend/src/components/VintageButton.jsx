import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const VintageButton = ({ children, onClick, className, variant = 'primary', disabled = false }) => {
  const base = "px-6 py-3 rounded-full font-serif font-bold text-lg shadow-lg wax-seal transition-all active:scale-95 border-2 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100";
  const styles = {
    primary: "bg-gold text-ink border-ink/20 hover:bg-[#D4AF37]",
    secondary: "bg-ink text-parchment border-gold/50 hover:bg-[#3D2B1F]",
    crimson: "bg-crimson text-parchment border-ink/20 hover:bg-[#A00000]",
  };

  return (
    <button 
      onClick={onClick} 
      className={cn(base, styles[variant], className)}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default VintageButton;
