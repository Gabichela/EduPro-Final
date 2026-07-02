import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import CourseCard, { CoursePreview } from "./CourseCard";

export default function CoursesGrid({ pageSize = 12 }: { pageSize?: number }) {
  const [courses, setCourses] = useState<CoursePreview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCourses() {
      setLoading(true);
      const { data, error } = await supabase
        .from("courses")
        .select(`
          id, slug, title, short_description, image_url, price, rating, total_students,
          instructor:profiles(id, full_name, avatar_url)
        `)
        .order("created_at", { ascending: false })
        .limit(pageSize);

      if (!error && data) {
        const formatted = data.map((row: any) => ({
          ...row,
          instructor: Array.isArray(row.instructor) ? row.instructor[0] : row.instructor
        }));
        setCourses(formatted);
      }
      setLoading(false);
    }
    loadCourses();
  }, [pageSize]);

  if (loading) return <div className="text-center py-20">Cargando catálogo...</div>;

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-8">Catálogo de Cursos</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {courses.map((course) => (
          <CourseCard 
            key={course.id} 
            course={course} 
            isEnrolled={false} // <--- AÑADIDO: Por ahora marcado como false
          />
        ))}
      </div>
    </section>
  );
}










