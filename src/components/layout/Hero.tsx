// src/components/Hero.tsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  const [offset, setOffset] = useState(0);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const HERO_SRC = "/assets/hero.jpg";

  useEffect(() => {
    let rafId = 0;
    function onScroll() {
      const scrolled = window.scrollY;
      const raw = scrolled * 0.1;
      const clamped = Math.max(Math.min(raw, 40), -40);
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => setOffset(clamped));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // preload/fallback
  useEffect(() => {
    const img = new Image();
    img.src = HERO_SRC;
    img.onerror = () => {
      if (bgRef.current) {
        bgRef.current.style.backgroundImage = `url('https://picsum.photos/seed/hero/1200/800')`;
      }
    };
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 flex flex-col md:flex-row items-center gap-12 relative z-10">
        {/* LEFT - texto */}
        <div className="flex-1 z-20">
          <div className="max-w-xl">
            <h1
              className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 fade-slide-up delay-100"
              style={{ animationDelay: "120ms" }}
            >
              Es hora de aprender y crecer con EduPro
            </h1>

            <p
              className="mt-4 text-lg text-slate-600 fade-slide-up delay-200"
              style={{ animationDelay: "200ms" }}
            >
              Unete a nuestra comunidad de aprendices hoy mismo.
            </p>

            <div className="mt-6 flex gap-4 fade-in delay-300" style={{ animationDelay: "320ms" }}>
              {/* Ver ofertas -> usa Link para navegar a /courses?offer=true */}
              <Link
                to="/courses?offer=true"
                className="btn-gradient px-6 py-3 rounded-lg text-white font-semibold inline-flex items-center justify-center"
                aria-label="Ver ofertas"
              >
                Ver ofertas
              </Link>

              {/* Explorar -> catálogo principal */}
              <Link
                to="/courses"
                className="px-6 py-3 rounded-lg border font-semibold bg-white/80 backdrop-blur text-slate-900 inline-flex items-center justify-center"
                aria-label="Explorar catálogo"
              >
                Explorar
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT - imagen con parallax y degradado lateral tipo Udemy */}
        <div className="flex-1 z-20">
          <div className="relative w-full h-72 md:h-96 overflow-hidden rounded-3xl shadow-2xl">
            {/* Background image layer */}
            <div
              ref={bgRef}
              className="absolute inset-0 hero-bg-parallax"
              style={{
                backgroundImage: `url('${HERO_SRC}')`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "50% 18%",
                transform: `translateY(${offset}px)`,
                transition: "transform 0.08s linear",
              }}
            />

            {/* Degradado lateral tipo Udemy (superposición) */}
            <div
              className="absolute inset-y-0 right-0 w-2/5 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 65%, rgba(255,255,255,0.9) 100%)",
              }}
            />

            {/* Sutil overlay para contraste */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/8 to-transparent pointer-events-none" />

            {/* offscreen img para preload / accesibilidad */}
            <img src={HERO_SRC} alt="Estudiante aprendiendo" className="sr-only" />
          </div>
        </div>
      </div>

      {/* fondo decorativo detrás con degradado suave */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(800px 400px at 10% 20%, rgba(99,102,241,0.06), transparent 20%), radial-gradient(600px 300px at 90% 80%, rgba(99,102,241,0.04), transparent 25%)",
        }}
      />
    </section>
  );
}

