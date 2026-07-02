import React from 'react';
import { Course } from '../models/Course';
import { Trash2, Edit, BookOpen } from 'lucide-react';

interface CourseTableProps {
  courses: Course[];
  onEdit: (course: Course) => void;
  onDelete: (id: string) => void;
  onManageLessons: (course: Course) => void;
}

export const CourseTable = ({ courses, onEdit, onDelete, onManageLessons }: CourseTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b">
            <th className="p-4 text-slate-600">CURSO</th>
            <th className="p-4 text-slate-600">INSTRUCTOR</th>
            <th className="p-4 text-slate-600 text-right">ACCIONES</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {courses.map((course) => (
            <tr key={course.id} className="hover:bg-slate-50">
              <td className="p-4 font-bold text-slate-800">{course.title}</td>
              <td className="p-4 text-slate-500">
                {typeof course.instructor === 'object' && course.instructor !== null 
                  ? (course.instructor as any).full_name 
                  : course.instructor || "Sin instructor"}
              </td>
              <td className="p-4 text-right flex justify-end gap-2">
                <button onClick={() => onManageLessons(course)} className="bg-indigo-600 text-white px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-indigo-700">
                  <BookOpen size={16} /> Lecciones
                </button>
                <button onClick={() => onEdit(course)} className="bg-slate-200 text-slate-700 px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-slate-300">
                  <Edit size={16} /> Editar
                </button>
                <button onClick={() => onDelete(course.id)} className="text-red-500 p-2 hover:bg-red-50 rounded-lg">
                  <Trash2 size={20} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};