import React, { useState } from 'react';
import { Mail, Lock, LogIn, Loader2 } from 'lucide-react';

export interface LoginFormProps {
  onSuccess: () => void;
  onSwitch: () => void;
  // Si necesitas mantener onSubmit y loading, puedes dejarlos opcionales o integrarlos
  onSubmit?: (email: string, pass: string) => void; 
  loading?: boolean;
}

export default function LoginForm({ onSuccess, onSwitch, onSubmit, loading }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí llamarías a tu lógica de autenticación y luego a onSuccess()
    if (onSubmit) {
      onSubmit(email, pass);
    }
    // Suponiendo que el éxito ocurre tras el submit
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-500">
      <div>
        <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest">
          Email
        </label>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-violet-500/10 focus:bg-white outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300"
            placeholder="ingeniera@edupro.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest">
          Contraseña
        </label>
        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
          <input
            type="password"
            required
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-violet-500/10 focus:bg-white outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300"
            placeholder="••••••••"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-[#8b5cf6] to-[#a855f7] text-white py-4 rounded-2xl font-black text-[11px] tracking-widest uppercase hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-200 mt-2 disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="animate-spin" size={18} />
        ) : (
          <LogIn size={18} strokeWidth={2.5} />
        )}
        {loading ? 'Entrando...' : 'Iniciar Sesión'}
      </button>

      <button 
        type="button" 
        onClick={onSwitch}
        className="w-full text-center text-[10px] text-slate-400 hover:text-violet-600 uppercase font-bold tracking-widest mt-4"
      >
        ¿No tienes cuenta? Regístrate
      </button>
    </form>
  );
}