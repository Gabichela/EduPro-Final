// src/lib/auth.ts
import { supabase } from "./supabase";

/**
 * Resultado común:
 * - devuelve { user, session, error }
 */
export type AuthResult = {
  user: any | null;
  session: any | null;
  error: any | null;
};

export async function registerUser(
  email: string,
  password: string,
  full_name?: string
): Promise<AuthResult> {
  try {
    // signUp (v2)
    const signRes = await supabase.auth.signUp({
      email,
      password,
    });

    // signRes.data contiene user y session
    const user = signRes.data?.user ?? null;
    const session = signRes.data?.session ?? null;
    const error = signRes.error ?? null;

    // Si se creó usuario (user exists) intentamos crear row en profiles solo si user.id existe
    if (user?.id) {
      try {
        // Insertamos profile; usamos user.email si viene en user (evita null contra restricciones DB)
        await supabase.from("profiles").insert([
          {
            id: user.id,
            full_name: full_name ?? null,
            email: user.email ?? email ?? null,
          },
        ]);
      } catch (e) {
        // Log y no hacemos throw (no romper el signup)
        console.warn("No se pudo crear profile row:", e);
      }
    }

    return { user, session, error };
  } catch (err) {
    return { user: null, session: null, error: err };
  }
}

export async function loginUser(email: string, password: string): Promise<AuthResult> {
  try {
    const res = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    const user = res.data?.user ?? null;
    const session = res.data?.session ?? null;
    const error = res.error ?? null;
    return { user, session, error };
  } catch (err) {
    return { user: null, session: null, error: err };
  }
}

export async function logoutUser(): Promise<{ error: any | null }> {
  try {
    const res = await supabase.auth.signOut();
    return { error: res.error ?? null };
  } catch (err) {
    return { error: err };
  }
}
