import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import ReactMarkdown from 'react-markdown';

export default function LessonViewer() {
  const { id } = useParams();
  const [lesson, setLesson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const fetchLesson = async () => {
      const { data, error } = await supabase
        .from('lessons')
        .select('*, course_id')
        .eq('id', id)
        .single();
      
      if (!error) setLesson(data);
      setLoading(false);
    };
    fetchLesson();
  }, [id]);

  const markAsComplete = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user || !lesson) return;

    // 1. Buscamos la inscripción
    const { data: enrollment } = await supabase
      .from('enrollments')
      .select('id')
      .eq('user_id', user.id)
      .eq('course_id', lesson.course_id)
      .single();

    if (enrollment) {
      // 2. Guardamos en la base de datos
      const { error } = await supabase
        .from('lesson_progress')
        .upsert({ 
          user_id: user.id, 
          lesson_id: lesson.id, 
          enrollment_id: enrollment.id 
        }, { onConflict: 'user_id, lesson_id' });

      if (!error) {
        setIsCompleted(true);
        alert("¡Lección marcada como completada!");
      }
    }
  };

  if (loading) return <div className="p-10 text-center">Cargando...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-sm rounded-lg">
      <h1 className="text-3xl font-black mb-6">{lesson.title}</h1>
      
      {/* Reproductor de video */}
      <div className="aspect-video w-full mb-6 bg-black rounded-xl overflow-hidden">
        <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${lesson.video_url.split('v=')[1]}`} allowFullScreen />
      </div>

      {/* BOTÓN DE PROGRESO */}
      <button 
        onClick={markAsComplete}
        className={`w-full py-3 rounded-xl font-bold ${isCompleted ? 'bg-green-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
      >
        {isCompleted ? "✓ Lección Completada" : "Marcar esta lección como completada"}
      </button>

      <div className="mt-8 prose max-w-none">
        <ReactMarkdown>{lesson.description || lesson.content}</ReactMarkdown>
      </div>
    </div>
  );
}