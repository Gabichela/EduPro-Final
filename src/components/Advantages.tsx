// src/components/Advantages.tsx
import React from "react";

const items = [
  { title: "Contenido de Calidad", desc: "Cursos creados por expertos en cada área con contenido actualizado." },
  { title: "Comunidad Activa", desc: "Conecta con miles de estudiantes y docentes alrededor del mundo." },
  { title: "Certificados Oficiales", desc: "Obtén certificados verificables al completar tus cursos." },
  { title: "Progreso Personalizado", desc: "Sigue tu avance y recibe recomendaciones adaptadas." },
];

export const Advantages: React.FC = () => {
  return (
    <section className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-semibold text-slate-900 mb-3 text-center">
          Ventajas de la Plataforma
        </h3>
        <p className="text-center text-slate-500 mb-12 max-w-2xl mx-auto">
          Descubre por qué miles de estudiantes y docentes eligen esta plataforma para su desarrollo profesional.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((it, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--brand-1)] to-[var(--brand-2)] text-white flex items-center justify-center text-2xl font-bold shadow-md">
                ✓
              </div>

              <h4 className="mt-5 font-semibold text-slate-900 text-lg">{it.title}</h4>
              <p className="mt-2 text-sm text-slate-500">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

