import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import QuickViewDrawer from '../components/QuickViewDrawer';
import { productService } from '../services/productService';
import { inventoryService } from '../services/inventoryService';
import VintageButton from '../components/VintageButton';

const ProductListPage = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
    // Realtime stock polling demo (SBA mindset)
    const interval = setInterval(fetchStocks, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAllProducts();
      // Map images based on titles for demo consistency if not provided by backend
      const mapped = data.map(p => ({
        ...p,
        image: p.name.toLowerCase().includes('watch') ? '/watch.png' :
               p.name.toLowerCase().includes('journal') ? '/journal.png' :
               p.name.toLowerCase().includes('pen') ? '/pen.png' :
               p.name.toLowerCase().includes('compass') ? '/compass.png' : '/placeholder.png'
      }));
      setProducts(mapped);
    } catch (err) {
      setError("Unable to retrieve artifacts from the guild archives.");
      // Fallback to mock for demo purposes if backend PU is not up yet
      console.warn("Backend not available, using mock data for demo.");
      setProducts([
        { id: 1, name: "iPhone 15", price: 1200, stock: 10, image: '/watch.png' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchStocks = async () => {
    // Only fetch stocks for currently visible products
    const updatedProducts = await Promise.all(products.map(async (p) => {
      try {
        const stockData = await inventoryService.getStock(p.id);
        return { ...p, stock: stockData.stock || p.stock };
      } catch {
        return p;
      }
    }));
    setProducts(updatedProducts);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center font-serif italic text-2xl">Consulting the archives...</div>;
  if (error && products.length === 0) return <div className="min-h-screen flex items-center justify-center text-crimson font-serif">{error}</div>;

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative py-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 parchment-texture opacity-50" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="inline-block border-y border-gold/50 py-1 px-4 mb-4">
              <span className="text-xs font-sans uppercase tracking-[0.4em] text-crimson font-bold">Midnight Flash Collection</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-serif italic text-ink leading-tight">
              Artifacts of a <br/>
              <span className="text-gold">Forgotten Era</span>
            </h2>
            <p className="text-xl font-merriweather max-w-2xl mx-auto text-ink/70 italic">
              "Time is the only true currency. Spend it on things that whisper stories of the past."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 p-6 lg:p-12">
        {products.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onProductClick={setViewingProduct} 
            onAddToCart={onAddToCart} 
          />
        ))}
      </div>

      <QuickViewDrawer 
        product={viewingProduct} 
        isOpen={!!viewingProduct} 
        onClose={() => setViewingProduct(null)} 
        onAddToCart={onAddToCart} 
      />
    </div>
  );
};

export default ProductListPage;
