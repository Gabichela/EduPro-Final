// src/lib/storage.ts
import { supabase } from "./supabase";

/**
 * Dado un path almacenado en la BD, intenta devolver una URL pública.
 * Si el valor ya es URL absoluta, la devuelve tal cual.
 * Si está vacío, devuelve null.
 */
export async function getPublicUrlIfExists(path?: string | null) {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;

  try {
    // ajustar bucket name si lo llamaste diferente
    const { data } = supabase.storage.from("course-images").getPublicUrl(path);
    return data?.publicUrl ?? null;
  } catch (err) {
    console.warn("getPublicUrl error", err);
    return null;
  }
}
