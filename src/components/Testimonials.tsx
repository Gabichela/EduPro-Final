import React from "react";

const data = [
  { name: "María González", role: "Estudiante de Marketing", text: "EduPro transformó mi carrera. Los cursos son excelentes y los instructores muy profesionales." },
  { name: "Carlos Ramírez", role: "Desarrollador Web", text: "La mejor plataforma de aprendizaje online. He completado 5 cursos y todos superaron mis expectativas." },
  { name: "Ana Torres", role: "Diseñadora UX", text: "Contenido de primera calidad y una comunidad increíble. ¡Totalmente recomendado!" },
];

export const Testimonials: React.FC = () => {
  return (
    <section className="bg-[#f8fafc] py-20 px-8 border-t border-b border-slate-100 w-full">
      <div className="max-w-7xl mx-auto">
        {/* Título estilizado */}
        <h3 className="text-3xl font-black text-center text-slate-900 tracking-tight mb-12">
          Lo Que Dicen Nuestros Usuarios
        </h3>
        
        {/* Grilla de Tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.map((d, i) => (
            <div 
              key={i} 
              className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col gap-4"
            >
              {/* Encabezado del usuario */}
              <div className="flex items-center gap-4">
                <img 
                  src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${d.name}`} 
                  alt={d.name}
                  className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100/50 flex-shrink-0"
                />
                <div>
                  <h4 className="font-black text-slate-900 text-base leading-tight">{d.name}</h4>
                  <p className="text-xs text-slate-400 font-bold mt-0.5">{d.role}</p>
                </div>
              </div>

              {/* Cuerpo del Testimonio */}
              <p className="text-slate-500 font-medium text-sm leading-relaxed italic">
                "{d.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
