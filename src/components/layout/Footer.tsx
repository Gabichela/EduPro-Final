import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 px-8 border-t border-slate-100 mt-auto">
      <div className="max-w-7xl mx-auto">
        {/* Grilla de Contenido */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Branding */}
          <div className="space-y-3">
            <Link to="/" className="text-xl font-black text-indigo-700 tracking-tight block">
              EduPro<span className="text-fuchsia-500">.</span>
            </Link>
            <p className="text-slate-500 font-medium text-sm">Aprende en línea con expertos.</p>
          </div>

          {/* Empresa */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">Empresa</h4>
            <ul className="space-y-2 text-sm font-semibold text-slate-500">
              <li><Link to="/about" className="hover:text-indigo-600 transition-colors">Sobre nosotros</Link></li>
              <li><Link to="/jobs" className="hover:text-indigo-600 transition-colors">Empleo</Link></li>
              <li><Link to="/blog" className="hover:text-indigo-600 transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Recursos */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">Recursos</h4>
            <ul className="space-y-2 text-sm font-semibold text-slate-500">
              <li><Link to="/help" className="hover:text-indigo-600 transition-colors">Centro de ayuda</Link></li>
              <li><Link to="/contact" className="hover:text-indigo-600 transition-colors">Contáctanos</Link></li>
              <li><Link to="/policies" className="hover:text-indigo-600 transition-colors">Políticas</Link></li>
            </ul>
          </div>

          {/* Suscríbete */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">Suscríbete</h4>
            <p className="text-sm font-medium text-slate-500 leading-snug">Recibe novedades y ofertas en tu correo</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input 
                type="email" 
                placeholder="tu@correo.com" 
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:border-indigo-500 focus:outline-none transition-all text-slate-700"
                required
              />
              <button 
                type="submit" 
                className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-xs uppercase hover:bg-indigo-700 transition-colors"
              >
                OK
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-100 pt-8 text-xs font-bold text-slate-400">
          <p>© {new Date().getFullYear()} EduPro Learning Platform. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}