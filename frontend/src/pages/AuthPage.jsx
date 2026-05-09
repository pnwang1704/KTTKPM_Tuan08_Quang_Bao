import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Lock, Mail } from 'lucide-react';
import VintageInput from '../components/VintageInput';
import VintageButton from '../components/VintageButton';
import { authService } from '../services/authService';

const AuthPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', password: '', fullName: '', email: '' });
  const [error, setError] = useState('');

  const handleChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = async () => {
    setError('');
    try {
      if (isLogin) {
        const res = await authService.login(formData.username, formData.password);
        onLogin(res.data);
      } else {
        await authService.register(formData.username, formData.password, formData.fullName, formData.email);
        alert("Guild registration successful! Please enter the ledger.");
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.message || "Archive access denied.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 parchment-texture">
      <div className="relative w-full max-w-md" style={{ perspective: "1500px" }}>
        <AnimatePresence mode="wait">
          {isLogin ? (
            <motion.div
              key="login"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="bg-parchment-light border-8 border-[#2C1E16]/10 shadow-2xl p-10 rounded-lg relative overflow-hidden"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-gold/30 -mr-4 -mt-4 rotate-45" />
              <div className="relative z-10">
                <div className="text-center mb-8">
                  <h2 className="text-4xl font-serif text-ink italic mb-2">Member Ledger</h2>
                  <p className="text-xs text-ink/40 font-sans uppercase tracking-[0.2em]">Authenticating Presence</p>
                </div>
                <div className="space-y-6">
                  {error && <p className="text-crimson text-xs text-center italic">{error}</p>}
                  <VintageInput 
                    label="Credential Name" 
                    icon={User} 
                    placeholder="Enter your moniker..." 
                    value={formData.username}
                    onChange={(e) => handleChange(e, 'username')}
                  />
                  <VintageInput 
                    label="Secret Key" 
                    type="password" 
                    icon={Lock} 
                    placeholder="••••••••" 
                    value={formData.password}
                    onChange={(e) => handleChange(e, 'password')}
                  />
                  <VintageButton onClick={handleSubmit} className="w-full mt-8">
                    Affix Seal & Enter
                  </VintageButton>
                  <p className="text-center text-sm mt-6 font-serif">
                    New to the guild?{" "}
                    <button onClick={() => setIsLogin(false)} className="text-crimson underline decoration-gold underline-offset-4 font-bold">
                      Sign the Registry
                    </button>
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="register"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="bg-parchment-light border-8 border-[#2C1E16]/10 shadow-2xl p-10 rounded-lg relative overflow-hidden"
              style={{ backfaceVisibility: "hidden" }}
            >
              <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-gold/30 -ml-4 -mt-4 -rotate-45" />
              <div className="relative z-10">
                <div className="text-center mb-8">
                  <h2 className="text-4xl font-serif text-ink italic mb-2">Guild Registry</h2>
                  <p className="text-xs text-ink/40 font-sans uppercase tracking-[0.2em]">Recording New Membership</p>
                </div>
                <div className="space-y-4">
                  {error && <p className="text-crimson text-xs text-center italic">{error}</p>}
                  <VintageInput 
                    label="Full Name" 
                    icon={User} 
                    placeholder="Johnathan Doe" 
                    value={formData.fullName}
                    onChange={(e) => handleChange(e, 'fullName')}
                  />
                  <VintageInput 
                    label="Courier Address" 
                    type="email" 
                    icon={Mail} 
                    placeholder="john@domain.com" 
                    value={formData.email}
                    onChange={(e) => handleChange(e, 'email')}
                  />
                  <VintageInput 
                    label="Credential Name" 
                    icon={User} 
                    placeholder="Moniker" 
                    value={formData.username}
                    onChange={(e) => handleChange(e, 'username')}
                  />
                  <VintageInput 
                    label="New Secret Key" 
                    type="password" 
                    icon={Lock} 
                    placeholder="••••••••" 
                    value={formData.password}
                    onChange={(e) => handleChange(e, 'password')}
                  />
                  <VintageButton onClick={handleSubmit} className="w-full mt-8">
                    Apply Wax Seal
                  </VintageButton>
                  <p className="text-center text-sm mt-6 font-serif">
                    Already bound by contract?{" "}
                    <button onClick={() => setIsLogin(true)} className="text-crimson underline decoration-gold underline-offset-4 font-bold">
                      Return to Ledger
                    </button>
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AuthPage;
