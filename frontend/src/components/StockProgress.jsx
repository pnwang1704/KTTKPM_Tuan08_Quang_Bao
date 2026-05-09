import React from 'react';
import { motion } from 'framer-motion';

const StockProgress = ({ current, max }) => {
  const percentage = (current / max) * 100;
  return (
    <div className="w-full space-y-1">
      <div className="flex justify-between text-[10px] font-sans uppercase tracking-tighter font-bold">
        <span className="text-crimson">Inventory Scarcity</span>
        <span className="text-ink/60">{current} / {max} Left</span>
      </div>
      <div className="h-1.5 w-full bg-ink/10 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full bg-crimson"
        />
      </div>
    </div>
  );
};

export default StockProgress;
