import React from 'react';

const VintageInput = ({ label, type = "text", icon: Icon, placeholder, value, onChange }) => (
  <div className="flex flex-col gap-1 group">
    <label className="text-xs uppercase tracking-widest text-ink/60 font-sans ml-1">{label}</label>
    <div className="relative border-b-2 border-ink/20 group-focus-within:border-gold transition-colors flex items-center">
      {Icon && <Icon className="w-4 h-4 text-ink/40 mr-2" />}
      <input 
        type={type} 
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="bg-transparent py-2 w-full focus:outline-none font-merriweather placeholder:text-ink/30 text-ink"
      />
    </div>
  </div>
);

export default VintageInput;
