import React, { useState, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, User as UserIcon } from 'lucide-react';

import { CartProvider, useCart } from './context/CartContext';
import AuthPage from './pages/AuthPage';
import ProductListPage from './pages/ProductListPage';
import CheckoutModal from './components/CheckoutModal';
import { orderService } from './services/orderService';

// --- Main App Component ---

const AppContent = () => {
  const { user, login, logout, cart, addToCart, totalPrice, fetchCart } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [flyItems, setFlyItems] = useState([]);
  const cartRef = useRef(null);

  const handleAddToCartAnimation = (e, product) => {
    const rect = e.target.getBoundingClientRect();
    const cartRect = cartRef.current?.getBoundingClientRect();
    
    if (cartRect) {
      const newItem = {
        id: Date.now(),
        x: rect.left,
        y: rect.top,
        img: product.image
      };
      setFlyItems(prev => [...prev, newItem]);
      
      addToCart(product);
      
      setTimeout(() => {
        setFlyItems(prev => prev.filter(item => item.id !== newItem.id));
      }, 800);
    }
  };

  const handleCheckout = async () => {
    if (!user) return;
    await orderService.checkout(user.id);
    await fetchCart(); // Refresh cart after checkout
  };

  return (
    <div className="min-h-screen bg-parchment text-ink selection:bg-gold/30">
      <AnimatePresence mode="wait">
        {!user ? (
          <AuthPage onLogin={() => login({ id: 'u001', name: 'Explorer' })} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Header */}
            <header className="sticky top-0 z-30 bg-parchment/80 backdrop-blur-md border-b border-ink/10 px-6 py-4 flex justify-between items-center shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-ink rounded-full flex items-center justify-center text-gold shadow-lg border border-gold/20">
                  <span className="font-serif font-bold text-xl">V</span>
                </div>
                <div>
                  <h1 className="text-2xl font-serif italic font-black leading-none">VINTAGE ECHOES</h1>
                  <p className="text-[9px] font-sans uppercase tracking-[0.3em] text-ink/60">SBA Flash Sale Demo</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 group cursor-pointer" onClick={logout}>
                   <UserIcon className="w-4 h-4 text-gold" />
                   <span className="font-serif italic text-sm group-hover:text-gold transition-colors">Sign Out</span>
                </div>
                
                <div className="relative" ref={cartRef}>
                  <button 
                    onClick={() => cart.length > 0 && setIsCheckoutOpen(true)}
                    className="p-3 bg-parchment-light border border-ink/10 rounded-full shadow-inner hover:shadow-lg transition-all active:scale-90"
                  >
                    <ShoppingCart className="w-6 h-6 text-ink" />
                    <AnimatePresence>
                      {cart.length > 0 && (
                        <motion.span
                          key={cart.length}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 500, damping: 15 }}
                          className="absolute -top-1 -right-1 bg-crimson text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-parchment"
                        >
                          {cart.length}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </header>

            <main>
              <Routes>
                <Route path="/" element={<ProductListPage onAddToCart={handleAddToCartAnimation} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            {/* Footer */}
            <footer className="mt-20 border-t border-ink/10 py-12 px-6 bg-parchment-light">
              <div className="text-center text-[10px] font-sans uppercase tracking-[0.5em] text-ink/30">
                © 2026 Space-Based Flash Sale Guild • Realtime Data Grid
              </div>
            </footer>

            <CheckoutModal 
              isOpen={isCheckoutOpen} 
              onClose={() => setIsCheckoutOpen(false)} 
              total={totalPrice}
              onConfirm={handleCheckout}
            />

            {/* Fly-to-cart animations */}
            {flyItems.map(item => {
              const cartRect = cartRef.current?.getBoundingClientRect();
              if (!cartRect) return null;
              return (
                <motion.div
                  key={item.id}
                  initial={{ left: item.x, top: item.y, opacity: 1, scale: 1 }}
                  animate={{ 
                    left: cartRect.left + 20, 
                    top: cartRect.top + 20, 
                    opacity: 0, 
                    scale: 0.2,
                    rotate: 360
                  }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="fixed z-[200] pointer-events-none"
                >
                  <img src={item.img} className="w-16 h-16 rounded-full border-2 border-gold shadow-2xl object-cover" alt="" />
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </Router>
  );
}
