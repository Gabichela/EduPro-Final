import { useEffect, useState, ChangeEvent } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [course, setCourse] = useState({ 
    title: '', description: '', category: '', price: 0, 
    level: 'Principiante', image_url: '', is_published: false, learning_outcomes: '' 
  });
  
  const [lessons, setLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();

      const { data: courseData } = await supabase
        .from('courses')
        .select('*')
        .eq('id', id)
        .single();

      if (courseData && user && courseData.instructor_id !== user.id) {
        alert("No tienes permiso para editar este curso");
        navigate('/admin');
        return;
      }

      const { data: lessonsData } = await supabase
        .from('lessons')
        .select('id, title, order_index')
        .eq('course_id', id)
        .order('order_index', { ascending: true });

      if (courseData) {
        setCourse({
          title: courseData.title || '',
          description: courseData.description || '',
          category: courseData.category || '',
          price: courseData.price ?? 0,
          level: courseData.level || 'Principiante',
          image_url: courseData.image_url || '',
          is_published: !!courseData.is_published,
          learning_outcomes: courseData.learning_outcomes || ''
        });
      }
      if (lessonsData) setLessons(lessonsData);
      setLoading(false);
    };
    fetchData();
  }, [id, navigate]);

  const handleUpdate = async () => {
    setSaving(true);
    let finalImageUrl = course.image_url;

    try {
      // AQUÍ ESTÁ EL CAMBIO: Usamos 'course-images' tal cual aparece en tu dashboard
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${id}-${Math.random()}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from('course-images') 
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from('course-images').getPublicUrl(fileName);
        finalImageUrl = data.publicUrl;
      }

      const { error } = await supabase
        .from('courses')
        .update({
          title: course.title,
          description: course.description,
          category: course.category,
          price: Number(course.price) || 0,
          level: course.level,
          image_url: finalImageUrl,
          is_published: course.is_published,
          learning_outcomes: course.learning_outcomes
        })
        .eq('id', id);

      if (error) throw error;
      alert("¡Cambios guardados correctamente!");
      navigate('/admin');
    } catch (error: any) {
      alert("Error al guardar: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-10">Cargando datos...</div>;

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-black mb-8">Editando: {course.title}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <label className="block text-sm font-bold text-slate-700">Título</label>
          <input value={course.title} onChange={(e) => setCourse(prev => ({...prev, title: e.target.value}))} className="w-full border p-3 rounded-lg" />

          <label className="block text-sm font-bold text-slate-700">Imagen de Portada (Subir archivo)</label>
          <input 
            type="file" 
            accept="image/*"
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              if (e.target.files && e.target.files[0]) setFile(e.target.files[0]);
            }} 
            className="w-full border p-3 rounded-lg" 
          />
          {course.image_url && !file && <p className="text-xs text-gray-500">Imagen actual cargada.</p>}

          <label className="block text-sm font-bold text-slate-700">Descripción</label>
          <textarea value={course.description} onChange={(e) => setCourse(prev => ({...prev, description: e.target.value}))} className="w-full border p-3 rounded-lg" rows={4} />
          
          <button 
            onClick={handleUpdate} 
            disabled={saving}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition"
          >
            {saving ? "Guardando..." : "Guardar Cambios"}
          </button>
        </div>
        
        <div className="bg-slate-100 p-6 rounded-2xl border">
          <h2 className="text-xl font-bold mb-4">Lecciones ({lessons.length})</h2>
          <Link to={`/admin/courses/${id}/lessons/new`} className="block w-full text-center bg-white border-2 border-dashed border-indigo-400 text-indigo-600 p-2 rounded mb-4 hover:bg-indigo-50 font-bold">
            + Añadir nueva lección
          </Link>
          {lessons.map((lesson) => (
             <div key={lesson.id} className="bg-white p-3 mb-2 rounded border flex justify-between items-center shadow-sm">
               <span>{lesson.title}</span>
               <Link to={`/admin/courses/${id}/lessons/${lesson.id}/edit`} className="text-blue-600 font-bold hover:underline">Editar</Link>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}