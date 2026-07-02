import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, Lock, PlayCircle } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  content?: string;
  is_preview?: boolean; // Aseguramos que esta propiedad exista
}

interface Props {
  lessons: Lesson[];
  onSelect: (lesson: Lesson) => void;
  activeLessonId?: string;
  isEnrolled?: boolean; // Agregamos esto para saber si el usuario compró
}

export default function CourseAccordion({ lessons, onSelect, activeLessonId, isEnrolled }: Props) {
  const [openLessonId, setOpenLessonId] = useState<string | null>(null);

  if (!lessons || lessons.length === 0) return <p className="p-4 text-slate-500">No hay lecciones aún.</p>;

  return (
    <div className="w-full space-y-2">
      {lessons.map((lesson) => {
        const canAccess = isEnrolled || lesson.is_preview;
        
        return (
          <div key={lesson.id} className={`border rounded-xl overflow-hidden bg-white ${activeLessonId === lesson.id ? 'ring-2 ring-indigo-600' : ''}`}>
            <button 
              onClick={() => {
                setOpenLessonId(openLessonId === lesson.id ? null : lesson.id);
                onSelect(lesson);
              }}
              className="w-full p-4 flex justify-between items-center hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3 font-bold text-slate-700">
                {canAccess ? (
                  <PlayCircle size={18} className="text-indigo-600" />
                ) : (
                  <Lock size={18} className="text-slate-400" />
                )}
                {lesson.title}
              </div>
              {openLessonId === lesson.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            
            {openLessonId === lesson.id && (
              <div className="p-4 border-t bg-slate-50 text-sm text-slate-600 leading-relaxed">
                {canAccess ? (
                   <p>{lesson.content || "Sin descripción disponible."}</p>
                ) : (
                   <p className="italic text-slate-400">Debes inscribirte al curso para ver el contenido completo.</p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}