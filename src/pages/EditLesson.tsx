import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function EditLesson() {
  const { lessonId, courseId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState({ title: '', video_url: '', content: '', file_url: '' });
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchLesson = async () => {
      const { data: lessonData } = await supabase
        .from('lessons')
        .select('*')
        .eq('id', lessonId)
        .single();

      if (lessonData) {
        setData({ 
          title: lessonData.title || '', 
          video_url: lessonData.video_url || '', 
          content: lessonData.content || '',
          file_url: lessonData.file_url || ''
        });
      }
    };
    fetchLesson();
  }, [lessonId]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let finalFileUrl = data.file_url;

    if (file) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('lesson-files')
        .upload(fileName, file);

      if (uploadError) {
        alert("Error al subir archivo: " + uploadError.message);
        setLoading(false);
        return;
      }

      const { data: urlData } = supabase.storage.from('lesson-files').getPublicUrl(uploadData.path);
      finalFileUrl = urlData.publicUrl;
    }

    const { error } = await supabase
      .from('lessons')
      .update({ 
        title: data.title, 
        video_url: data.video_url, // Esto permite el cambio de enlace
        content: data.content,
        file_url: finalFileUrl 
      })
      .eq('id', lessonId);
    
    if (error) alert("Error: " + error.message);
    else navigate(`/admin/courses/${courseId}/edit`); 
    setLoading(false);
  };

  return (
    <div className="p-10 max-w-xl mx-auto">
      <Link to={`/admin/courses/${courseId}/edit`} className="text-indigo-600 mb-4 block">← Volver al curso</Link>
      
      <form onSubmit={handleUpdate} className="bg-white p-8 rounded-3xl shadow-lg border space-y-4">
        <h1 className="text-2xl font-bold mb-6">Editar Lección</h1>
        
        <input 
          className="w-full p-3 border rounded-xl" 
          value={data.title} 
          onChange={(e) => setData(prev => ({...prev, title: e.target.value}))} 
          placeholder="Título" 
        />
        
        {/* Aquí está el campo para cambiar el enlace */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-600">URL del video de YouTube:</label>
          <input 
            className="w-full p-3 border rounded-xl" 
            value={data.video_url} 
            onChange={(e) => setData(prev => ({...prev, video_url: e.target.value}))} 
            placeholder="Pega el enlace de YouTube aquí para sustituir el anterior" 
          />
          <p className="text-[10px] text-red-500">
            * Si el video da error, pega un enlace nuevo aquí.
          </p>
        </div>

        <div className="border p-3 rounded-xl bg-slate-50">
          <label className="block text-xs font-bold text-gray-500 mb-2">
            Archivo actual: {data.file_url ? "Cargado" : "Ninguno"}
          </label>
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </div>
        
        <textarea 
          className="w-full p-3 border rounded-xl" 
          value={data.content} 
          onChange={(e) => setData(prev => ({...prev, content: e.target.value}))} 
          rows={5} 
          placeholder="Contenido" 
        />
        
        <button disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition">
          {loading ? "Actualizando..." : "Actualizar Cambios"}
        </button>
      </form>
    </div>
  );
}    