// src/models/User.ts
export type UserRole = 'admin' | 'instructor' | 'student';

export interface User {
  id: string;
  email: string;
  full_name?: string;     // Usaremos esta propiedad obligatoriamente
  avatar_url?: string;
  role: UserRole;
  enrolled_courses?: string[];
  wishlist?: string[];
  created_at?: string;
}