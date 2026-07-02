import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import EditProfile from '../profile/EditProfile';
import { Heart, ShoppingBag } from 'lucide-react';

const Navbar = () => {
  const [session, setSession] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) fetchProfile(session.user.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) fetchProfile(session.user.id);
      else setProfile(null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name, role, avatar_url')
      .eq('id', userId);
      
    if (!error && data && data.length > 0) {
      setProfile(data[0]);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsDropdownOpen(false);
    navigate('/');
  };

  return (
    <nav className="flex justify-between items-center py-3 px-4 md:px-8 bg-white border-b border-slate-100 relative z-[100]">
      <Link to="/" className="font-black text-xl md:text-2xl text-violet-600">EduPro</Link>
      
      <div className="flex items-center gap-3 md:gap-6">
        <Link to="/courses" className="font-bold text-sm md:text-base text-slate-500 hover:text-violet-600">Cursos</Link>
        
        <Link to="/wishlist" className="text-slate-500 hover:text-red-500 transition-colors">
          <Heart className="w-5 h-5 md:w-6 md:h-6" />
        </Link>
        <Link to="/cart" className="text-slate-500 hover:text-violet-600 transition-colors">
          <ShoppingBag className="w-5 h-5 md:w-6 md:h-6" />
        </Link>
        
        {session ? (
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-1 p-1 md:p-2 rounded-2xl hover:bg-slate-50 transition-all"
            >
              <span className="font-bold text-sm md:text-base text-slate-700 truncate max-w-[80px]">
                {profile?.full_name?.split(' ')[0] || "Perfil"}
              </span>
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 bg-white border shadow-2xl rounded-3xl p-6 w-72 z-50">
                <EditProfile user={{ ...profile, id: session.user.id }} />
                
                <Link 
                  to="/dashboard" 
                  onClick={() => setIsDropdownOpen(false)}
                  className="block text-center mt-4 py-3 bg-slate-100 text-slate-700 font-bold rounded-2xl hover:bg-slate-200 transition-all"
                >
                  📚 Mi Aprendizaje
                </Link>
                
                {profile?.role === 'instructor' && (
                  <Link 
                    to="/admin" 
                    onClick={() => setIsDropdownOpen(false)}
                    className="block text-center mt-2 py-3 bg-violet-50 text-violet-600 font-black rounded-2xl transition-all"
                  >
                    👨‍🏫 Panel Instructor
                  </Link>
                )}
                
                <button 
                  onClick={handleLogout} 
                  className="w-full mt-2 py-3 text-red-500 font-bold hover:bg-red-50 rounded-2xl transition-all"
                >
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/auth" className="bg-violet-600 text-white px-4 py-2 md:px-6 rounded-xl font-bold text-sm md:text-base">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;