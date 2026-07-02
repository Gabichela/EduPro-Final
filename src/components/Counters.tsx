import React, { useEffect, useState } from "react";

function Counter({ to, label }: { to: number; label: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let start = 0;
    const dur = 1200;
    const step = Math.ceil(to / (dur / 50));
    const t = setInterval(() => {
      start += step;
      if (start >= to) {
        setN(to);
        clearInterval(t);
      } else setN(start);
    }, 50);
    return () => clearInterval(t);
  }, [to]);
  return (
    <div className="bg-white/10 rounded-xl px-4 py-3 text-white">
      <div className="text-2xl font-bold">{n.toLocaleString()}</div>
      <div className="text-sm">{label}</div>
    </div>
  );
}

export default function Counters() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-md">
      <Counter to={10000} label="Estudiantes" />
      <Counter to={500} label="Cursos" />
      <Counter to={200} label="Instructores" />
    </div>
  );
}
