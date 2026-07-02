import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Lock, CheckCircle, BookOpen, ShoppingBag } from 'lucide-react';
import { supabase } from '../lib/supabase';
import CourseAccordion from '../components/CourseAccordion';

export default function CoursePage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [activeLesson, setActiveLesson] = useState<any>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      if (!courseId) return;
      setLoading(true);
      try {
        const { data: courseData } = await supabase.from('courses').select('*').eq('id', courseId).single();
        setCourse(courseData);

        const { data: lessonsData } = await supabase
          .from('lessons')
          .select('*')
          .eq('course_id', courseId)
          .order('order_index');
        
        setLessons(lessonsData || []);
        if (lessonsData?.length) setActiveLesson(lessonsData[0]);

        const { data: { user } } = await supabase.auth.getUser();
        if (user && courseData) {
          const { data: enrollment } = await supabase
            .from('enrollments')
            .select('id')
            .eq('user_id', user.id)
            .eq('course_id', courseData.id)
            .maybeSingle();
          setIsEnrolled(!!enrollment || user.id === courseData.instructor_id);
        }
      } catch (err) {
        console.error("Error al cargar:", err);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [courseId]);

  const addToCart = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return navigate('/login');

    const { error } = await supabase.from('cart').insert([{ user_id: user.id, course_id: courseId }]);
    if (error) {
      if (error.code === '23505') alert("Ya está en tu cesta");
      else alert("Error al añadir");
    } else {
      navigate('/cart');
    }
  };

  if (loading) return <div className="p-20 text-center">Cargando...</div>;
  if (!course) return <div className="p-20 text-center">Curso no encontrado.</div>;

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-10">
      <h1 className="text-4xl font-black mb-8">{course.title}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
           <div className="bg-slate-900 aspect-video rounded-3xl flex items-center justify-center text-white overflow-hidden shadow-2xl">
             {isEnrolled ? (
               activeLesson?.video_url ? (
                 <iframe 
                   className="w-full h-full"
                   src={activeLesson.video_url} 
                   title={activeLesson.title}
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                   allowFullScreen
                 />
               ) : (
                 <p className="text-slate-400">Selecciona una lección para comenzar</p>
               )
             ) : (
               <div className="text-center p-8">
                 <Lock size={48} className="mx-auto mb-4"/>
                 <p>Contenido bloqueado. Debes inscribirte para ver este curso.</p>
               </div>
             )}
           </div>
        </div>

        <div className="lg:col-span-1 bg-white p-6 rounded-2xl border shadow-lg h-fit sticky top-24">
          <p className="text-4xl font-black mb-6">${course.price || "0.00"}</p>
          
          {!isEnrolled ? (
            <button onClick={addToCart} className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 flex items-center justify-center gap-2">
              <ShoppingBag size={20} /> Comprar ahora
            </button>
          ) : (
            <div className="flex items-center text-green-600 font-bold bg-green-50 p-4 rounded-xl">
              <CheckCircle className="mr-2" /> Ya tienes acceso
            </div>
          )}
          
          <div className="mt-8">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><BookOpen size={20} /> Temario</h3>
            <CourseAccordion lessons={lessons} onSelect={setActiveLesson} activeLessonId={activeLesson?.id} isEnrolled={isEnrolled} />
          </div>
        </div>
      </div>
    </div>
  );
}