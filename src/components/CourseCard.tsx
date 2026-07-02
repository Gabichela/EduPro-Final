import React, { useState } from "react";
import { User, Star, Clock, Heart, ShoppingBag, CheckCircle } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";
import { getImageUrl } from "../lib/utils";
import { supabase } from "../lib/supabase";
import CartModal from './CartModal';

export type InstructorPreview = {
  id: string;
  full_name?: string | null;
  avatar_url?: string | null;
};

export type CoursePreview = {
  id: string;
  slug?: string | null;
  title: string;
  short_description?: string | null;
  image_url?: string | null;
  price?: number | null;
  rating?: number | null;
  total_students?: number | null;
  duration?: number | null;
  instructor?: InstructorPreview | null;
};

interface CourseCardProps {
  course: CoursePreview;
  isEnrolled: boolean; 
}

export default function CourseCard({ course, isEnrolled }: CourseCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const formattedPrice = course.price && course.price > 0
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(course.price)
    : "Gratis";

  const addToWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Inicia sesión para guardar este curso");

    const { error } = await supabase.from('wishlist').insert([{ user_id: user.id, course_id: course.id }]);
    if (error) {
      if (error.code === '23505') alert("¡Ya está en tu lista de deseos!");
      else alert("Error al guardar");
    } else {
      setIsWishlisted(true);
      alert("¡Guardado en Wishlist!");
    }
  };

  const addToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Inicia sesión para comprar");

    const { error } = await supabase.from('cart').insert([{ user_id: user.id, course_id: course.id }]);
    if (error) {
      if (error.code === '23505') alert("¡Ya está en tu carrito!");
      else alert("Error al añadir al carrito");
    } else {
      setShowModal(true);
    }
  };

  return (
    <>
      <article className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full relative">
        
        <div className="absolute top-3 right-3 z-20 flex gap-2">
          <button onClick={addToWishlist} className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-all">
            <Heart className={`w-5 h-5 ${isWishlisted ? 'text-red-500 fill-red-500' : 'text-slate-400'}`} />
          </button>
          {!isEnrolled && (
            <button onClick={addToCart} className="p-2 bg-indigo-600/90 backdrop-blur-sm rounded-full shadow-md hover:bg-indigo-600 transition-all text-white">
              <ShoppingBag className="w-5 h-5" />
            </button>
          )}
        </div>

        <Link to={`/courses/${course.slug ?? course.id}`} className="flex flex-col h-full">
          <div className="relative h-48 w-full overflow-hidden bg-slate-100">
            <img src={getImageUrl(course.image_url)} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => (e.currentTarget.src = "https://placehold.co/800x400")} />
          </div>

          <div className="p-5 flex flex-col flex-1">
            <h3 className="text-slate-900 font-bold text-lg leading-tight group-hover:text-indigo-600 transition-colors line-clamp-2">{course.title}</h3>
            <p className="text-sm text-slate-500 mt-2 line-clamp-2">{course.short_description || "Sin descripción"}</p>

            {course.instructor && (
              <div className="flex items-center gap-2 mt-3 text-slate-600">
                <div className="w-6 h-6 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center">
                  {course.instructor.avatar_url ? <img src={getImageUrl(course.instructor.avatar_url)} alt={course.instructor.full_name || "Instructor"} className="w-full h-full object-cover" /> : <User size={14} />}
                </div>
                <span className="text-xs font-medium text-slate-600">{course.instructor.full_name || "Instructor"}</span>
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
              {isEnrolled ? (
                <div className="flex items-center gap-1 text-green-600 font-bold text-sm bg-green-50 px-3 py-1 rounded-full">
                  <CheckCircle size={16} /> <span>Ya inscrito</span>
                </div>
              ) : (
                <span className="text-lg font-black text-slate-900">{formattedPrice}</span>
              )}
              
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-slate-500">
                  <Clock size={14} />
                  <span className="text-xs font-bold text-slate-700">{course.duration ? `${course.duration} hrs` : "0 hrs"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span className="text-xs font-bold text-slate-700">{course.rating?.toFixed(1) ?? "0.0"}</span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </article>

      {showModal && (
        <CartModal course={course} onClose={() => setShowModal(false)} onGoToCart={() => navigate('/cart')} />
      )}
    </>
  );
}