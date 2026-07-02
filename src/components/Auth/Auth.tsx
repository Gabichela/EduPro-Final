// src/lib/auth.ts
import { supabase } from "../../lib/supabase";

export async function registerUser(email: string, password: string, fullName?: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
    },
  });

  if (error) throw error;

  // si user devuelto, crear/actualizar perfil (upsert)
  const user = data?.user;
  if (user) {
    const { error: upsertError } = await supabase.from("profiles").upsert({
      id: user.id,
      email: user.email,
      full_name: fullName,
    });
    if (upsertError) console.warn("profiles upsert warning", upsertError);
  }

  return data;
}

export async function loginUser(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function logoutUser() {
  await supabase.auth.signOut();
}
