import React, { useState } from 'react';
import { User, Mail, Lock, UserPlus, Loader2, GraduationCap } from 'lucide-react';

export interface RegisterFormProps {
  onSuccess: () => void;
  onSwitch: () => void;
  onSubmit?: (email: string, pass: string, name?: string, role?: string) => void;
  loading?: boolean;
}

export default function RegisterForm({ onSuccess, onSwitch, onSubmit, loading }: RegisterFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [role, setRole] = useState('student');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(email, pass, name, role);
    }
    // Suponiendo que el registro es exitoso tras ejecutar el onSubmit
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-in fade-in duration-500">
      <div>
        <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest">
          Nombre Completo
        </label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-violet-500/10 focus:bg-white outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300"
            placeholder="Nombre completo"
          />
        </div>
      </div>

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
            placeholder="tu@email.com"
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

      <div>
        <label 
          htmlFor="role-select" 
          className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-widest"
        >
          ¿Qué eres en EduPro?
        </label>
        <div className="relative">
          <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
          <select 
            id="role-select"
            name="role"
            title="Selecciona tu rol en la plataforma"
            value={role} 
            onChange={(e) => setRole(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-violet-500/10 focus:bg-white outline-none transition-all font-bold text-slate-700 appearance-none cursor-pointer"
          >
            <option value="student">🎓 Estudiante</option>
            <option value="teacher">👨‍🏫 Maestro / Instructor</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-[#8b5cf6] to-[#a855f7] text-white py-4 rounded-2xl font-black text-[11px] tracking-widest uppercase hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-200 mt-2 disabled:opacity-50"
      >
        {loading ? <Loader2 className="animate-spin" size={18} /> : <UserPlus size={18} strokeWidth={2.5} />}
        {loading ? 'Creando cuenta...' : 'Registrarme'}
      </button>

      <button 
        type="button" 
        onClick={onSwitch}
        className="w-full text-center text-[10px] text-slate-400 hover:text-violet-600 uppercase font-bold tracking-widest mt-4"
      >
        ¿Ya tienes cuenta? Iniciar Sesión
      </button>
    </form>
  );
}