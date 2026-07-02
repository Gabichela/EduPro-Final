import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function CreateCourse() {
  const [course, setCourse] = useState({
    title: '',
    short_description: '',
    description: '',
    learning_outcomes: '',
    price: '',
    duration: '',
    level: 'Principiante',
    category: '',
    is_published: true
  });
  
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert("Inicia sesión para continuar");
      setLoading(false);
      return;
    }

    let imageUrl = '';
    if (file) {
      const fileName = `${Date.now()}_${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from('course-images')
        .upload(fileName, file);
        
      if (!uploadError) {
        imageUrl = supabase.storage.from('course-images').getPublicUrl(fileName).data.publicUrl;
      }
    }

    const { error } = await supabase.from('courses').insert([{ 
      ...course,
      price: parseFloat(course.price),
      image_url: imageUrl, 
      instructor_id: user.id 
    }]);

    if (error) {
      alert("Error al guardar: " + error.message);
    } else {
      // Mensaje de éxito antes de navegar
      alert("¡Curso creado exitosamente! Ya está disponible en tu catálogo.");
      navigate('/admin');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="p-10 max-w-xl mx-auto bg-white rounded-xl border shadow-sm my-10">
      <h1 className="text-2xl font-bold mb-6">Crear Nuevo Curso</h1>
      
      <div className="space-y-4">
        <input className="w-full p-3 border rounded-lg" placeholder="Título del curso" onChange={(e) => setCourse({...course, title: e.target.value})} required />
        <input className="w-full p-3 border rounded-lg" placeholder="Descripción breve (catálogo)" onChange={(e) => setCourse({...course, short_description: e.target.value})} required />
        <textarea className="w-full p-3 border rounded-lg h-32" placeholder="Descripción detallada" onChange={(e) => setCourse({...course, description: e.target.value})} />
        <textarea className="w-full p-3 border rounded-lg h-20" placeholder="Objetivos de aprendizaje (separa por comas)" onChange={(e) => setCourse({...course, learning_outcomes: e.target.value})} />
        
        <div className="grid grid-cols-2 gap-4">
          <input type="number" className="p-3 border rounded-lg" placeholder="Precio ($)" onChange={(e) => setCourse({...course, price: e.target.value})} required />
          <input className="p-3 border rounded-lg" placeholder="Duración (ej: 5 horas)" onChange={(e) => setCourse({...course, duration: e.target.value})} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <input className="p-3 border rounded-lg" placeholder="Categoría" onChange={(e) => setCourse({...course, category: e.target.value})} />
          <select className="p-3 border rounded-lg" onChange={(e) => setCourse({...course, level: e.target.value})} value={course.level}>
            <option value="Principiante">Principiante</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
          </select>
        </div>

        <div className="pt-2">
          <label className="block text-sm font-medium text-slate-700 mb-2">Portada del curso</label>
          <input type="file" className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </div>

        <button disabled={loading} className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition">
          {loading ? "Guardando..." : "Guardar Curso"}
        </button>
      </div>
    </form>
  );
}