import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from "../lib/supabase";
import { Plus, ArrowLeft } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  is_published: boolean;
  instructor_id: string;
}

export default function AdminDashboard() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('courses')
      .select('id, title, is_published, instructor_id')
      .eq('instructor_id', user.id)
      .order('id', { ascending: false }); 
      
    if (error) {
      console.error("Error al cargar cursos:", error);
    } else if (data) {
      setCourses(data);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm("¿Estás seguro de que quieres eliminar este curso? Esta acción es irreversible.")) {
      const { error } = await supabase.from('courses').delete().eq('id', id);
      
      if (error) {
        alert("Error al eliminar el curso: " + error.message);
      } else {
        setCourses(courses.filter(course => course.id !== id));
      }
    }
  };

  if (loading) return <div className="p-10 text-center">Cargando cursos...</div>;

  return (
    <div className="p-4 md:p-10 max-w-7xl mx-auto">
      {/* Navegación de retorno */}
      <Link to="/dashboard" className="flex items-center text-indigo-600 font-bold mb-6 hover:underline">
        <ArrowLeft size={20} className="mr-2" /> Volver a Mi Aprendizaje
      </Link>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h1 className="text-2xl md:text-3xl font-black">Panel de Instructor</h1>
        <Link to="/create-course" className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition w-full sm:w-auto text-center">
          <Plus size={20} className="inline mr-2" /> Crear Curso
        </Link>
      </div>
      
      <div className="bg-white rounded-3xl shadow-lg border p-4 md:p-6">
        {courses.length === 0 ? (
          <p className="text-center text-slate-500 py-10">Aún no tienes cursos creados como instructor.</p>
        ) : (
          courses.map((course) => (
            <div key={course.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b p-4 hover:bg-slate-50 transition gap-4">
              <div className="flex flex-col">
                <span className="font-medium text-lg">{course.title}</span>
                <span className={`text-xs font-bold mt-1 w-max px-2 py-0.5 rounded-full ${course.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                  {course.is_published ? 'Publicado' : 'Borrador'}
                </span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start sm:items-center">
                <Link to={`/admin/courses/${course.id}/edit`} className="text-amber-600 hover:text-amber-800 font-semibold transition text-sm sm:text-base">
                  ✏️ Editar
                </Link>
                <button 
                  onClick={() => handleDelete(course.id)} 
                  className="text-red-600 hover:text-red-800 font-semibold transition text-sm sm:text-base"
                >
                  🗑️ Eliminar
                </button>
                <Link to={`/admin/courses/${course.id}/lessons`} className="text-blue-600 hover:text-blue-800 font-semibold transition text-sm sm:text-base whitespace-nowrap">
                  📚 Ver Lecciones
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}