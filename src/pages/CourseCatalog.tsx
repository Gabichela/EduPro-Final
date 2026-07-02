import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import CourseCard from "../components/CourseCard";

export default function CourseCatalog() {
  const [courses, setCourses] = useState<any[]>([]);
  const [enrolledIds, setEnrolledIds] = useState<string[]>([]); // ESTADO NUEVO
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      
      const { data: { user } } = await supabase.auth.getUser();

      // 1. Cargar cursos
      const { data: courseData } = await supabase
        .from("courses")
        .select(`*, instructor:profiles(id, full_name, avatar_url)`)
        .order("created_at", { ascending: false });
      
      setCourses(courseData || []);

      // 2. Cargar IDs de cursos comprados por el usuario
      if (user) {
        const { data: enrollments } = await supabase
          .from("enrollments")
          .select("course_id")
          .eq("user_id", user.id);
        
        if (enrollments) {
          setEnrolledIds(enrollments.map((e) => e.course_id));
        }
      }
      
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <div className="text-center py-20">Cargando...</div>;

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Catálogo de Cursos</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((c) => (
          <CourseCard 
            key={c.id} 
            course={c} // Pasamos el objeto completo
            isEnrolled={enrolledIds.includes(c.id)} // PASAMOS EL ESTADO DE INSCRIPCIÓN
          />
        ))}
      </div>
    </main>
  );
}        