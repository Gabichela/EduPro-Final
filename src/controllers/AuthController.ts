import { supabase } from '../lib/supabase'

export const AuthController = {
  async register(email: string, password: string, fullName?: string) {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) return { data: null, error }
    const user = data.user
    if (user) {
      await supabase.from('profiles').insert({ id: user.id, email, full_name: fullName || '' })
    }
    return { data, error: null }
  },

  async login(email: string, password: string) {
    return await supabase.auth.signInWithPassword({ email, password })
  },

  async logout() {
    return await supabase.auth.signOut()
  },

  async getUser() {
    const { data } = await supabase.auth.getUser()
    return data.user
  }
}


