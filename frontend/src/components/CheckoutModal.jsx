import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, CreditCard, Package } from 'lucide-react';
import VintageButton from './VintageButton';

const CheckoutModal = ({ isOpen, onClose, total, onConfirm }) => {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm();
      setIsConfirmed(true);
      setTimeout(() => {
        onClose();
        setIsConfirmed(false);
      }, 3000);
    } catch (error) {
      alert("Checkout failed: " + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[100] p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            className="relative bg-parchment-light w-full max-w-lg p-10 shadow-[0_0_100px_rgba(0,0,0,0.5)] border-t-[16px] border-gold rounded-sm parchment-texture overflow-hidden"
          >
            {isConfirmed ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="text-center py-12 space-y-6"
              >
                <div className="relative inline-block">
                  <motion.div
                    initial={{ scale: 3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                    className="w-32 h-32 bg-crimson rounded-full flex items-center justify-center shadow-xl mx-auto border-4 border-gold"
                  >
                    <CheckCircle className="w-16 h-16 text-parchment" />
                  </motion.div>
                </div>
                <h2 className="text-4xl font-serif italic text-ink">Contract Sealed</h2>
                <p className="font-merriweather text-ink/70">Your order has been recorded in the guild archives. Expect delivery by courier shortly.</p>
              </motion.div>
            ) : (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-3xl font-serif text-ink underline decoration-gold/30 underline-offset-8">Purchase Manifest</h2>
                  <p className="text-[10px] font-sans text-ink/40 uppercase tracking-[0.3em] mt-4">Transaction ID: #X-772-VNTG</p>
                </div>

                <div className="space-y-4 font-serif italic text-lg border-y border-ink/10 py-6">
                  <div className="flex justify-between">
                    <span>Artifacts Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Courier Service</span>
                    <span>$12.50</span>
                  </div>
                  <div className="flex justify-between text-2xl font-bold text-crimson mt-4 pt-4 border-t border-ink/5">
                    <span>Grand Total</span>
                    <span>${(total + 12.50).toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-ink/5 p-4 rounded flex items-center gap-4 border border-ink/10">
                    <CreditCard className="w-8 h-8 text-gold" />
                    <div>
                      <p className="text-xs uppercase font-sans text-ink/60">Payment Method</p>
                      <p className="font-serif">Royal Imperial Express •••• 1888</p>
                    </div>
                  </div>
                </div>

                <VintageButton onClick={handleConfirm} className="w-full py-5 text-2xl shadow-2xl" variant="crimson" disabled={loading}>
                   {loading ? "Processing..." : "Confirm Purchase"}
                </VintageButton>
                
                <button onClick={onClose} className="w-full text-center text-sm font-sans uppercase tracking-widest text-ink/40 hover:text-ink transition-colors">
                  Discard Manifest
                </button>
              </div>
            )}

            <div className="absolute -bottom-10 -right-10 w-40 h-40 opacity-[0.03] pointer-events-none">
              <Package className="w-full h-full text-ink" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
