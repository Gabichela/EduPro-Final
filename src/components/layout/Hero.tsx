import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth >= 768) {
        const scrolled = window.scrollY;
        const raw = scrolled * 0.05; 
        const clamped = Math.max(Math.min(raw, 20), -20);
        setOffset(clamped);
      } else {
        setOffset(0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-28 flex flex-col md:flex-row items-center gap-8 md:gap-12">
        
        {/* TEXTO */}
        <div className="flex-1 w-full">
          <div className="max-w-xl">
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-slate-900">
              Es hora de aprender y crecer con EduPro
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Unete a nuestra comunidad de aprendices hoy mismo.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <Link to="/courses?offer=true" className="bg-violet-600 px-6 py-3 rounded-lg text-white font-semibold text-center hover:bg-violet-700 transition-all">
                Ver ofertas
              </Link>
              <Link to="/courses" className="px-6 py-3 rounded-lg border font-semibold bg-slate-100 text-slate-900 text-center hover:bg-slate-200 transition-all">
                Explorar
              </Link>
            </div>
          </div>
        </div>

        {/* IMAGEN - Ajustada con object-position */}
        <div className="flex-1 w-full">
          <div className="relative w-full h-[300px] md:h-[400px] rounded-3xl shadow-2xl overflow-hidden bg-slate-200">
            <img 
              src="/assets/hero.jpg" 
              alt="Estudiante con iPad" 
              className="w-full h-full object-cover transition-transform duration-75 ease-linear"
              style={{
                // objectPosition "50% 20%" sube el enfoque verticalmente para mostrar el rostro
                objectPosition: "50% 20%",
                transform: `translateY(${offset}px)` 
              }}
              onError={(e) => {
                console.error("Error cargando la imagen");
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}