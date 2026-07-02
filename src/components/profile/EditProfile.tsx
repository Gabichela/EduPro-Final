import React, { useState } from 'react';
import { AuthControllerSupabase } from '../../controllers/AuthControllerSupabase';
import { Loader2, Camera } from 'lucide-react';

export default function EditProfile({ user }: { user: any }) {
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setLoading(true);
    await AuthControllerSupabase.updateAvatar(user.id, e.target.files[0]);
    setLoading(false);
    window.location.reload(); // Recarga para ver el cambio de foto
  };

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h3 className="font-black text-slate-800">Tu Perfil</h3>
      
      <div className="relative group">
        <img 
          src={user.avatar_url || `https://ui-avatars.com/api/?name=${user.full_name}`} 
          className="w-24 h-24 rounded-full object-cover border-4 border-slate-100"
        />
        <label className="absolute bottom-0 right-0 bg-violet-600 p-2 rounded-full cursor-pointer hover:scale-110 transition-transform">
          {loading ? <Loader2 className="animate-spin text-white" size={16} /> : <Camera size={16} className="text-white" />}
          <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
        </label>
      </div>

      <p className="text-sm font-bold text-slate-600">{user.full_name}</p>
    </div>
  );
}