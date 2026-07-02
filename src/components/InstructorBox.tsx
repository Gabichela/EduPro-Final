import React from "react";

export type Instructor = {
  id?: string;
  full_name?: string | null;
  avatar_url?: string | null;
};

// Definimos los tipos de forma más elegante
type Props = 
  | { instructor: Instructor; name?: never; avatar?: never }
  | { instructor?: never; name: string; avatar?: string };

export default function InstructorBox({ instructor, name, avatar }: Props) {
  // Ahora TypeScript sabe exactamente qué variables existen
  const displayName = instructor?.full_name ?? name ?? "Instructor";
  const displayAvatar = instructor?.avatar_url ?? avatar ?? "/assets/avatar-placeholder.png";

  return (
    <div className="flex items-center gap-4">
      <img
        src={displayAvatar}
        alt={displayName}
        className="w-12 h-12 rounded-full object-cover border border-slate-100"
        onError={(e) => {
          e.currentTarget.src = "/assets/avatar-placeholder.png";
        }}
      />
      <div>
        <div className="font-semibold text-sm text-slate-900">{displayName}</div>
        <div className="text-xs text-slate-500 font-medium">Instructor</div>
      </div>
    </div>
  );
}