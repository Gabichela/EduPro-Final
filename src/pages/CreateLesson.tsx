import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function CreateLesson() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let fileUrl = '';

    // 1. Si hay un archivo, súbelo a Supabase Storage
    if (file) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const { data, error: uploadError } = await supabase.storage
        .from('lesson-files')
        .upload(fileName, file);

      if (uploadError) {
        alert("Error al subir archivo");
        setLoading(false);
        return;
      }
      // 2. Obtener URL pública
      const { data: urlData } = supabase.storage.from('lesson-files').getPublicUrl(data.path);
      fileUrl = urlData.publicUrl;
    }

    // 3. Insertar en la base de datos (asegúrate de tener la columna file_url en tu tabla)
    const { error } = await supabase.from('lessons').insert([{ 
      course_id: courseId, 
      title, 
      content, 
      video_url: videoUrl,
      file_url: fileUrl 
    }]);

    if (error) alert("Error al guardar en base de datos");
    else navigate(`/admin/courses/${courseId}/lessons`);
    
    setLoading(false);
  };

  return (
    <div className="p-10 max-w-2xl mx-auto bg-white rounded-2xl shadow border">
      <h1 className="text-2xl font-black mb-6">Nueva Lección</h1>
      <form onSubmit={handleSave} className="space-y-4">
        <input type="text" placeholder="Título" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-3 border rounded-xl" required />
        <input type="text" placeholder="URL de YouTube" value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} className="w-full p-3 border rounded-xl" />
        
        {/* Campo para subir archivos */}
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1">Archivo de apoyo (PDF, PPT, Word)</label>
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} className="w-full p-3 border rounded-xl" />
        </div>

        <textarea placeholder="Contenido" value={content} onChange={(e) => setContent(e.target.value)} className="w-full p-3 border rounded-xl h-48" required />
        <button disabled={loading} className="w-full p-3 bg-indigo-600 text-white rounded-xl font-bold">
          {loading ? "Guardando..." : "Guardar Lección"}
        </button>
      </form>
    </div>
  );
}