import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Lock, PlayCircle, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { isUUID } from '../lib/utils';

// Interfaces para mantener el tipado estricto
interface Course {
  id: string;
  title: string;
  short_description: string;
  price: number;
  instructor_id: string;
}

interface Lesson {
  id: string;
  title: string;
  video_url: string;
  is_preview: boolean;
  order_index: number | null;
}

export default function CourseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [isEnrolled, setIsEnrolled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function load() {
      if (!slug) return;
      setLoading(true);

      const column = isUUID(slug) ? "id" : "slug";

      const { data: courseData } = await supabase
        .from("courses")
        .select(`*`)
        .eq(column, slug)
        .maybeSingle();

      if (!courseData) { setLoading(false); return; }
      setCourse(courseData);

      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: enrollment } = await supabase
          .from("enrollments")
          .select("id")
          .eq("user_id", user.id)
          .eq("course_id", courseData.id)
          .maybeSingle();
        setIsEnrolled(!!enrollment || user.id === courseData.instructor_id);
      }
      
      // Consulta con ordenamiento jerárquico
      const { data: lessonData } = await supabase
        .from("lessons")
        .select("*")
        .eq("course_id", courseData.id)
        .order("order_index", { ascending: true, nullsFirst: false }) 
        .order("title", { ascending: true });

      if (lessonData && lessonData.length > 0) {
        setLessons(lessonData);
        setCurrentLesson(lessonData[0]);
      }
      setLoading(false);
    }
    load();
  }, [slug]);

  if (loading) return <div className="p-20 text-center">Cargando curso...</div>;
  if (!course) return <div className="p-20 text-center">Curso no encontrado</div>;

  const canAccess = isEnrolled || (currentLesson?.is_preview ?? false);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-black text-slate-900 mb-4">{course.title}</h1>
        <p className="text-xl text-slate-600 max-w-3xl">{course.short_description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-slate-900 aspect-video rounded-2xl flex items-center justify-center overflow-hidden shadow-2xl">
            {canAccess && currentLesson?.video_url ? (
              <iframe 
                src={currentLesson.video_url} 
                className="w-full h-full" 
                allowFullScreen 
                title="Lesson video"
              />
            ) : (
              <div className="text-center p-8 flex flex-col items-center">
                <Lock className="w-16 h-16 text-slate-500 mb-4" />
                <h2 className="text-2xl text-white font-bold mb-2">Contenido bloqueado</h2>
                <p className="text-slate-400 mb-6">Inscríbete para acceder a este contenido.</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xl">
            <p className="text-4xl font-black text-slate-900 mb-6">${course.price || "0.00"}</p>
            {!isEnrolled ? (
              <button 
                onClick={() => navigate('/cart')} 
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all text-lg shadow-lg"
              >
                Comprar este curso
              </button>
            ) : (
              <div className="flex items-center justify-center gap-2 text-green-600 font-bold bg-green-50 p-4 rounded-xl">
                <CheckCircle size={20} /> Ya estás inscrito
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold mb-4">Contenido del curso</h2>
            <div className="space-y-2">
              {lessons.map((lesson, index) => {
                const cleanTitle = lesson.title.split(/[:\-]/)[0].trim();
                
                return (
                  <button 
                    key={lesson.id} 
                    onClick={() => setCurrentLesson(lesson)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm transition-colors text-left ${currentLesson?.id === lesson.id ? 'bg-indigo-50 border border-indigo-200' : 'hover:bg-slate-50'}`}
                  >
                    {isEnrolled || lesson.is_preview ? (
                      <PlayCircle size={18} className="text-indigo-600 shrink-0" /> 
                    ) : (
                      <Lock size={18} className="text-slate-400 shrink-0" />
                    )}
                    <span className="font-medium text-slate-700 truncate min-w-0">
                      {index + 1}. {cleanTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}