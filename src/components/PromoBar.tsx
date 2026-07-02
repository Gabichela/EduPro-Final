// src/components/PromoBar.tsx
import React, { useState } from "react";

export default function PromoBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="bg-cyan-100 text-slate-900">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between gap-4">
        <div className="text-sm md:text-base">
          <strong>"¡Bienvenido a EduPro! Explora nuestra biblioteca de cursos y comienza a aprender hoy mismo."</strong>{" "}
        
        </div>
        <button
          onClick={() => setOpen(false)}
          aria-label="Cerrar anuncio"
          className="p-2 rounded-md hover:bg-white/60"
        >
          ✕
        </button>
      </div>
    </div>
  );
}


