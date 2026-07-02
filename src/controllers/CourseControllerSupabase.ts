import { supabase } from '../lib/supabase';
import { Course } from '../models/Course';

export class CourseControllerSupabase {
  static async getAllCourses(): Promise<Course[]> {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []).map(this.mapSupabaseToCourse);
  }

  static async deleteCourse(id: string): Promise<{ success: boolean; error?: string }> {
    try {
      // Borramos dependencias y luego el curso
      await supabase.from("sections").delete().eq("course_id", id);
      const { error } = await supabase.from("courses").delete().eq("id", id);
      
      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  private static mapSupabaseToCourse(data: any): Course {
    return {
      id: data.id as string,
      title: (data.title || "Sin título") as string,
      description: (data.description || "") as string,
      category: (data.category || "General") as string,
      level: (data.level || 'Principiante') as 'Principiante' | 'Intermedio' | 'Avanzado',
      price: Number(data.price || 0),
      rating: Number(data.rating || 0),
      students: Number(data.students || 0),
      instructor: (data.instructor || "Desconocido") as string,
      duration: (data.duration || "0h") as string,
      lessons: (Array.isArray(data.lessons) ? data.lessons : []) as any[],
    };
  }
}