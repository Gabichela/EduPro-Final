// src/lib/utils.ts

/**
 * Valida si un string tiene formato de UUID v4/v1
 */
export function isUUID(value: string | undefined | null) {
  if (!value) return false;
  return /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(
    value
  );
}

/**
 * Normaliza las URLs de las imágenes de Supabase
 */
export const getImageUrl = (path: string | null | undefined) => {
  if (!path) return "https://placehold.co/800x400";
  
  // Si la URL ya viene completa de Supabase o un externo, la dejamos igual
  if (path.startsWith('http')) return path;
  
  // Si es un path interno del bucket, construimos la ruta completa
  // Asegúrate de que VITE_SUPABASE_URL esté en tu archivo .env
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  return `${supabaseUrl}/storage/v1/object/public/${path}`;
};
