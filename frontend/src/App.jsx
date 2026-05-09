import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingCart, Zap } from 'lucide-react';

const API_PRODUCT = "http://localhost:8081/api/products";
const API_CART = "http://localhost:8082/api/cart";
const API_CHECKOUT = "http://localhost:8083/api/checkout";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});
  const [userId] = useState("user_" + Math.floor(Math.random() * 1000));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(API_PRODUCT);
      setProducts(res.data.data);
    } catch (err) {
      console.error("Error fetching products", err);
    }
  };

  const addToCart = async (productId) => {
    try {
      await axios.post(`${API_CART}/add?userId=${userId}&productId=${productId}&quantity=1`);
      alert("Added to cart!");
    } catch (err) {
      alert("Error adding to cart");
    }
  };

  const checkout = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_CHECKOUT}?userId=${userId}`);
      alert(res.data.message);
    } catch (err) {
      alert("Checkout failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8 bg-slate-900 text-white font-sans">
      <header className="flex justify-between items-center mb-12 border-b border-slate-700 pb-6">
        <div className="flex items-center gap-2">
          <Zap className="text-yellow-400 fill-yellow-400" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            FLASH SALE SPACE
          </h1>
        </div>
        <div className="flex gap-4 items-center">
          <span className="text-slate-400">User ID: {userId}</span>
          <button 
            onClick={checkout}
            disabled={loading}
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 px-6 py-2 rounded-full transition-all disabled:opacity-50"
          >
            <ShoppingCart size={20} />
            {loading ? "Processing..." : "Checkout Now"}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map(p => (
          <div key={p.id} className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-orange-500 transition-all group">
            <img src={p.imageUrl} alt={p.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform" />
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2">{p.name}</h2>
              <p className="text-slate-400 text-sm mb-4">{p.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-yellow-400">${p.price}</span>
                <button 
                  onClick={() => addToCart(p.id)}
                  className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
