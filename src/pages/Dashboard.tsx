import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Dashboard() {
  const [myCourses, setMyCourses] = useState<any[]>([]);
  const [recommendedCourses, setRecommendedCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // 1. Obtener cursos en los que el usuario está inscrito
      const { data: enrollments } = await supabase
        .from('enrollments')
        .select('course_id, courses(id, title, image_url, level)')
        .eq('user_id', user.id);

      const myCoursesList = enrollments?.map((e: any) => e.courses) || [];
      const myIds = myCoursesList.map((c: any) => c.id);
      setMyCourses(myCoursesList);

      // 2. Obtener cursos que NO tiene (Recomendados)
      let query = supabase.from('courses').select('id, title, image_url, level');
      
      if (myIds.length > 0) {
        query = query.not('id', 'in', `(${myIds.join(',')})`);
      }

      const { data: allCourses } = await query.limit(3);
      setRecommendedCourses(allCourses || []);
      
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) return <div className="p-10 text-center text-lg font-bold">Cargando dashboard...</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-10">
      {/* SECCIÓN 1: MIS CURSOS */}
      <h1 className="text-5xl font-black text-slate-900 mb-10 max-w-6xl mx-auto">Mi Aprendizaje</h1>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {myCourses.length > 0 ? (
          myCourses.map((course: any) => (
            <div key={course.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
              <img src={course.image_url} alt={course.title} className="w-full h-40 object-cover rounded-2xl mb-4" />
              <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase">{course.level || 'General'}</span>
              <h2 className="text-xl font-bold mt-3 mb-6">{course.title}</h2>
              <Link to={`/courses/${course.id}`} className="block w-full text-center bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition">
                Continuar Aprendiendo
              </Link>
            </div>
          ))
        ) : (
          <p className="text-slate-500">Aún no estás inscrito en ningún curso.</p>
        )}
      </div>

      {/* SECCIÓN 2: RECOMENDADOS */}
      {recommendedCourses.length > 0 && (
        <>
          <h2 className="text-3xl font-black text-slate-900 mb-8 max-w-6xl mx-auto">Cursos Recomendados</h2>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {recommendedCourses.map((course: any) => (
              <div key={course.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition">
                <img src={course.image_url} alt={course.title} className="w-full h-32 object-cover rounded-xl mb-4" />
                <h3 className="font-bold text-lg mb-1">{course.title}</h3>
                <p className="text-sm text-slate-500 mb-4 font-medium">{course.level || 'General'}</p>
                <Link to={`/courses/${course.id}`} className="text-indigo-600 font-bold text-sm hover:underline">
                  Ver detalles →
                </Link>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}