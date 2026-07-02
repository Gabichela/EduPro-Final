import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { LessonPreviewModal } from "../components/LessonPreviewModal";

export default function CourseLessons() {
  const { courseId } = useParams();
  const [lessons, setLessons] = useState<any[]>([]);
  const [courseTitle, setCourseTitle] = useState('');
  const [preview, setPreview] = useState<{ url: string; title: string } | null>(null);

  useEffect(() => {
    fetchData();
  }, [courseId]);

  const fetchData = async () => {
    const { data: courseData } = await supabase
      .from('courses')
      .select('title')
      .eq('id', courseId)
      .single();

    if (courseData) setCourseTitle(courseData.title);

    const { data: lessonsData } = await supabase
      .from('lessons')
      .select('*')
      .eq('course_id', courseId)
      .order('order_index', { ascending: true });

    setLessons(lessonsData || []);
  };

  const moveLesson = async (currentLesson: any, direction: 'up' | 'down') => {
    const currentIndex = lessons.findIndex(l => l.id === currentLesson.id);
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;

    if (targetIndex < 0 || targetIndex >= lessons.length) return;

    const targetLesson = lessons[targetIndex];

    // Intercambiamos los order_index
    const newCurrentOrder = targetLesson.order_index;
    const newTargetOrder = currentLesson.order_index;

    await supabase.from('lessons').update({ order_index: newCurrentOrder }).eq('id', currentLesson.id);
    await supabase.from('lessons').update({ order_index: newTargetOrder }).eq('id', targetLesson.id);

    fetchData(); // Recargamos la lista
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("¿Seguro que quieres eliminar esta lección?")) {
      await supabase.from('lessons').delete().eq('id', id);
      fetchData();
    }
  };

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <Link to="/admin" className="text-indigo-600 mb-4 block font-medium">← Volver al Panel</Link>
      <h1 className="text-4xl font-black mb-8">{courseTitle}</h1>

      <div className="space-y-3">
        {lessons.map((l, index) => (
          <div key={l.id} className="p-4 bg-white border rounded-xl flex justify-between items-center shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex flex-col">
                <button onClick={() => moveLesson(l, 'up')} className="text-xs hover:text-indigo-600">▲</button>
                <button onClick={() => moveLesson(l, 'down')} className="text-xs hover:text-indigo-600">▼</button>
              </div>
              <span className="font-bold text-slate-400">{index + 1}.</span>
              <span className="font-semibold">{l.title}</span>
            </div>
            
            <div className="flex gap-4 items-center">
              <Link to={`/admin/courses/${courseId}/lessons/${l.id}/edit`} className="text-blue-600 text-sm font-bold">Editar</Link>
              <button onClick={() => handleDelete(l.id)} className="text-red-600 text-sm font-bold">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
      
      <LessonPreviewModal 
        isOpen={!!preview} 
        onClose={() => setPreview(null)}
        videoUrl={preview?.url || ""}
        title={preview?.title || ""}
      />
    </div>
  );
}