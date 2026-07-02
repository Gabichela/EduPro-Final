import { Link, useLocation } from 'react-router-dom';

export default function PurchaseSuccess() {
  const location = useLocation();
  // Obtenemos el nombre del curso del estado, con un valor por defecto
  const { courseName } = location.state || { courseName: "tus nuevos cursos" };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="bg-white p-10 rounded-3xl shadow-lg border text-center max-w-lg">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="text-3xl font-black text-slate-900 mb-4">¡Compra exitosa!</h1>
        <p className="text-slate-600 mb-8">
          ¡Felicidades! Ya tienes acceso a <span className="font-bold text-slate-800">{courseName}</span>. 
          Esperamos que disfrutes mucho aprendiendo.
        </p>

        <div className="flex flex-col gap-3">
          <Link 
            to="/dashboard" 
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition"
          >
            Ir a Mi Aprendizaje
          </Link>
          <Link 
            to="/" 
            className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-200 transition"
          >
            Volver al Inicio
          </Link>
        </div>
      </div>
    </div>
  );
}