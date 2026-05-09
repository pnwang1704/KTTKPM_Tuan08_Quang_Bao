import React from 'react';
import { motion } from 'framer-motion';
import VintageButton from './VintageButton';
import StockProgress from './StockProgress';

const ProductCard = ({ product, onProductClick, onAddToCart }) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-parchment-light p-4 rounded-sm border border-ink/10 shadow-lg cursor-pointer group flex flex-col h-full"
      onClick={() => onProductClick(product)}
    >
      <div className="relative aspect-square mb-4 overflow-hidden rounded-sm border border-ink/5">
        <img 
          src={product.image || '/placeholder.png'} 
          alt={product.name} 
          className="w-full h-full object-cover filter grayscale-[0.3] sepia-[0.4] group-hover:sepia-0 transition-all duration-700 ease-out scale-110 group-hover:scale-100"
        />
        <div className="absolute top-2 left-2 bg-crimson text-white text-[10px] px-2 py-1 font-sans font-bold tracking-widest uppercase">
          Limited Sale
        </div>
      </div>
      
      <div className="flex-grow">
        <h3 className="text-xl font-serif text-ink leading-tight mb-2">{product.name}</h3>
        <p className="text-2xl font-serif text-gold font-bold mb-4">${product.price?.toFixed(2)}</p>
      </div>

      <div className="space-y-4">
        <StockProgress current={product.stock} max={product.maxStock || product.stock * 2} />
        <VintageButton 
          className="w-full text-sm py-2" 
          variant="secondary"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(e, product);
          }}
        >
          Add to Collection
        </VintageButton>
      </div>
    </motion.div>
  );
};

export default ProductCard;
