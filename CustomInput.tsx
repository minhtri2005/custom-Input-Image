import React from 'react';

interface CustomInputProps {
  label: string;
  icon: React.ReactNode;
  type?: string; 
  placeholder: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const CustomInput = ({ label, icon, type = "text", placeholder, name, value, onChange, error }: CustomInputProps) => {
  return (
    <div>
      <p className="text-white text-xs font-medium mb-1 block ml-1">{label}</p>
      <div className={`flex gap-4 bg-white/40 border border-white/40 px-4 p-3 rounded-xl text-lg items-center transition-all duration-200 focus-within:bg-black/20 focus-within:border-white/50 focus-within:ring-1 focus-within:ring-white/50  
        ${error ? 'border-red-500 ring-red-500' : 'border-white/40 focus-within:border-white/50 focus-within:ring-white/50'}
      `}>
        <div className="text-lg mr-2 text-white flex items-center">
            {icon}
        </div>
        
        <input 
          type={type} 
          placeholder={placeholder} 
          className="bg-transparent outline-none w-full text-white placeholder-white text-xs"
          name={name}
          value={value}
          onChange={onChange}
        />
      </div>
      {error && <p className="text-red-400 text-xs mt-1 ml-1">{error}</p>}
    </div>
  );
};

export default CustomInput;