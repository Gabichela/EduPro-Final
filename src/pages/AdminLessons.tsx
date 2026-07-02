import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { ArrowLeft, Loader2, Trash2 } from "lucide-react";

export default function AdminLessons() {
  const { courseId } = useParams();
  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [sections, setSections] = useState<any[]>([]);
  const [lessonTitle, setLessonTitle] = useState("");
  const [selectedSection, setSelectedSection] = useState("");

  useEffect(() => {
    fetchData();
  }, [courseId]);

  async function fetchData() {
    setLoading(true);
    
    // 1. Obtener datos del curso
    const { data: c } = await supabase
      .from("courses")
      .select("title")
      .eq("id", courseId)
      .single();
    setCourse(c);

    // 2. Obtener secciones y lecciones
    const { data: s } = await supabase.from("sections").select("*").eq("course_id", courseId);
    const { data: l } = await supabase.from("lessons").select("*").eq("course_id", courseId);
    
    setSections(s || []);
    setLessons(l || []);
    setLoading(false);
  }

  async function addLesson(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedSection) return alert("Por favor, selecciona una sección");
    
    const { error } = await supabase.from("lessons").insert([
      { title: lessonTitle, course_id: courseId, section_id: selectedSection }
    ]);
    
    if (error) {
      alert("Error: " + error.message);
    } else {
      setLessonTitle("");
      fetchData();
    }
  }

  async function deleteLesson(id: string) {
    if (!window.confirm("¿Estás seguro de eliminar esta lección?")) return;
    await supabase.from("lessons").delete().eq("id", id);
    fetchData();
  }

  if (loading) return <div className="p-20 text-center"><Loader2 className="animate-spin mx-auto" /></div>;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <Link to="/admin" className="flex items-center gap-2 text-gray-500 mb-6 hover:text-indigo-600">
        <ArrowLeft size={18} /> Volver al Panel
      </Link>
      
      {/* Encabezado con nombre del curso */}
      <h1 className="text-3xl font-black mb-8 text-gray-900">
        Gestionar: {course ? course.title : "Cargando curso..."}
      </h1>
      
      {/* Formulario */}
      <form onSubmit={addLesson} className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-8 flex gap-4 items-center">
        <input 
          className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="Nombre de la lección" 
          value={lessonTitle} 
          onChange={(e) => setLessonTitle(e.target.value)} 
          required
        />
        <select 
          className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
          onChange={(e) => setSelectedSection(e.target.value)}
          required
        >
          <option value="">Selecciona una sección</option>
          {sections.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
        </select>
        <button 
          type="submit" 
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition"
        >
          Guardar
        </button>
      </form>

      {/* Lista de lecciones */}
      <div className="space-y-3">
        {lessons.length > 0 ? (
          lessons.map((lesson) => (
            <div key={lesson.id} className="p-4 bg-white border border-gray-100 rounded-lg shadow-sm flex justify-between items-center">
              <span className="font-medium text-gray-700">{lesson.title}</span>
              <button onClick={() => deleteLesson(lesson.id)} className="text-red-400 hover:text-red-600">
                <Trash2 size={18} />
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-center py-10">No hay lecciones creadas todavía.</p>
        )}
      </div>
    </div>
  );
}