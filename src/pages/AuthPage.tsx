import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from "../lib/supabase";
import LoginForm from '../components/Auth/LoginForm';
import RegisterForm from '../components/Auth/RegisterForm';
import { Sparkles } from 'lucide-react';
import "../components/Auth/auth.css";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const state = location.state as { screen?: string };
    if (state?.screen === 'register') {
      setIsLogin(false);
    } else if (state?.screen === 'login') {
      setIsLogin(true);
    }
  }, [location]);

  // Lógica de cambio de modo para pasarla a los formularios
  const toggleMode = () => setIsLogin(!isLogin);

  // Lógica de éxito al completar la autenticación
  const handleSuccess = () => {
    // Si necesitas redirigir después de un registro exitoso, hazlo aquí
    if (isLogin) {
      // Redirección post-login se maneja dentro de handleAuth, 
      // pero esto sirve para limpiar errores o estados si es necesario
      setError(null);
    } else {
      setIsLogin(true);
    }
  };

  const handleAuth = async (email: string, pass: string, name?: string, role?: string) => {
    setLoading(true);
    setError(null);
    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass });
        if (error) throw error;

        const userRole = data.user?.user_metadata.role;
        if (userRole === 'teacher') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      } else {
        const { error } = await supabase.auth.signUp({ 
          email, 
          password: pass,
          options: { 
            data: { 
              full_name: name,
              role: role 
            } 
          }
        });
        if (error) throw error;
        alert('¡Registro iniciado! Revisa tu email para confirmar tu cuenta.');
        handleSuccess();
      }
    } catch (err: any) {
      setError(err.message || 'Error de autenticación');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfaff] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-[24px] bg-gradient-to-tr from-[#8b5cf6] to-[#a855f7] text-white mb-4 shadow-xl shadow-violet-200">
            <Sparkles size={32} />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">EduPro</h1>
          <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] mt-2">
            Systems Engineering Edition
          </p>
        </div>

        <div className="bg-white p-8 rounded-[40px] shadow-2xl shadow-indigo-100/50 border border-slate-50">
          {error && (
            <div className="bg-red-50 text-red-500 text-[11px] font-bold p-4 rounded-2xl border border-red-100 mb-6 animate-pulse">
              {error}
            </div>
          )}
          
          {isLogin ? (
            <LoginForm 
              onSubmit={handleAuth} 
              loading={loading} 
              onSuccess={handleSuccess} 
              onSwitch={toggleMode}
            />
          ) : (
            <RegisterForm 
              onSubmit={handleAuth} 
              loading={loading} 
              onSuccess={handleSuccess} 
              onSwitch={toggleMode}
            />
          )}
        </div>
      </div>
    </div>
  );
}