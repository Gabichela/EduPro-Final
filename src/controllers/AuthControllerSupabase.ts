import { supabase } from "../lib/supabase";

export class AuthControllerSupabase {
  
  /**
   * Actualiza el avatar del usuario en Storage y guarda la URL en profiles
   */
  static async updateAvatar(userId: string, file: File) {
    try {
      // 1. Definir una ruta única para la imagen
      const fileExt = file.name.split('.').pop();
      const fileName = `${userId}/avatar.${fileExt}`;

      // 2. Subir el archivo al bucket 'avatars'
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      // 3. Obtener la URL pública del archivo recién subido
      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName);

      // 4. Guardar la URL en la tabla 'profiles'
      const { error: dbError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', userId);

      if (dbError) throw dbError;

      return { success: true, publicUrl };
      
    } catch (error) {
      return { success: false, error };
    }
  }

  /**
   * Obtiene la sesión actual
   */
  static async getSession() {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  }

  /**
   * Cierre de sesión
   */
  static async signOut() {
    await supabase.auth.signOut();
  }
}