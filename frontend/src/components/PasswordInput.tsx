import { useState } from 'react';

interface PasswordInputProps {
  label: string;
  placeholder?: string;
  required?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const PasswordInput = ({ label, placeholder = "••••••••", required = true, value, onChange }: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col">
      <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-on-surface-variant mb-2 ml-1">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <span className="material-symbols-outlined text-on-surface-variant/60 text-xl group-focus-within:text-primary transition-colors">lock</span>
        </div>
        
        <input 
          type={showPassword ? "text" : "password"} 
          className="w-full bg-surface-container-low border-2 border-transparent focus:border-primary-container/30 focus:bg-white rounded-xl py-4 pl-12 pr-12 text-on-surface font-body text-base transition-all outline-none"
          placeholder={placeholder}
          required={required}
          value={value}
          onChange={onChange}
        />

        <button 
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute inset-y-0 right-4 flex items-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">
            {showPassword ? 'visibility_off' : 'visibility'}
          </span>
        </button>
      </div>
    </div>
  );
};