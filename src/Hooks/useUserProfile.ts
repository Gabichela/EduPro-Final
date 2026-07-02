import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function useUserProfile() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setProfile(null);
        setLoading(false);
        return;
      }

      // Consulta más segura: sin .single() que causa el error 400
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id);

      if (error) {
        console.error("Error al cargar perfil:", error);
      } else if (data && data.length > 0) {
        setProfile(data[0]);
      }
      
      setLoading(false);
    }

    load();
  }, []);

  return { profile, loading };
}