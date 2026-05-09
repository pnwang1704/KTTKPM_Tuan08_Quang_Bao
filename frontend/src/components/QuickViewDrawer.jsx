import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, ChevronRight } from 'lucide-react';
import VintageButton from './VintageButton';

const QuickViewDrawer = ({ product, isOpen, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-xl bg-parchment z-50 shadow-2xl border-l-4 border-gold/30 flex flex-col"
          >
            <div className="p-4 flex justify-end">
              <button onClick={onClose} className="p-2 hover:bg-ink/5 rounded-full transition-colors">
                <X className="w-6 h-6 text-ink" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8 lg:p-12 parchment-texture">
              <div className="aspect-[4/5] mb-8 rounded-sm overflow-hidden shadow-2xl border-4 border-white/50">
                <img src={product.image || '/placeholder.png'} className="w-full h-full object-cover sepia-[0.2]" alt={product.name} />
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-5xl font-serif text-ink italic leading-tight mb-2">{product.name}</h2>
                  <div className="flex items-baseline gap-4">
                    <span className="text-4xl font-serif text-gold font-black">${product.price?.toFixed(2)}</span>
                    <span className="text-crimson font-sans uppercase text-xs tracking-widest font-bold">In-Stock: {product.stock} Units Remaining</span>
                  </div>
                </div>

                <p className="text-lg font-merriweather leading-relaxed text-ink/80 border-l-2 border-gold/20 pl-6 italic">
                  "{product.description || 'No description available for this ancient artifact.'}"
                </p>

                <div className="pt-8 flex flex-col sm:flex-row gap-4">
                  <VintageButton 
                    className="flex-1 text-xl py-4" 
                    variant="crimson"
                    onClick={(e) => {
                      onAddToCart(e, product);
                      onClose();
                    }}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Claim This Artifact
                  </VintageButton>
                  <button className="flex items-center justify-center gap-2 font-serif text-ink/60 hover:text-ink transition-colors px-6">
                    Specifications <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QuickViewDrawer;
