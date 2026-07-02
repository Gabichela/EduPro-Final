// src/models/Course.ts

export interface Instructor {
  full_name: string;
  avatar_url?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'Principiante' | 'Intermedio' | 'Avanzado';
  price: number;
  rating: number;
  students: number;
  /** * Definimos instructor como un objeto (relación con profiles) 
   * o string para mantener compatibilidad.
   */
  instructor: Instructor | string | null;
  duration: string;
  lessons: any[];
}