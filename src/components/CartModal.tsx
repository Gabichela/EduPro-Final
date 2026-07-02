import { X, Check } from 'lucide-react';

export default function CartModal({ course, onClose, onGoToCart }: any) {
  if (!course) return null;

  return (
    // Fondo oscuro semi-transparente
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      {/* Contenedor del Modal */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative animate-in fade-in zoom-in duration-200">
        
        {/* Botón cerrar */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={24} />
        </button>
        
        {/* Título */}
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span className="bg-green-100 text-green-600 p-1 rounded-full">
            <Check size={20}/>
          </span>
          ¡Añadido a tu carrito!
        </h2>

        {/* Detalle del curso */}
        <div className="flex gap-4 border-t border-b py-4 my-4 items-center">
          <img 
            src={course.image_url || "https://placehold.co/100x80"} 
            alt={course.title} 
            className="w-24 h-16 object-cover rounded-lg" 
          />
          <div>
            <p className="font-bold text-slate-900 leading-tight">{course.title}</p>
            <p className="text-indigo-600 font-bold mt-1 text-lg">
              {typeof course.price === 'number' ? `$${course.price.toFixed(2)}` : "Gratis"}
            </p>
          </div>
        </div>

        {/* Botón de acción */}
        <button 
          onClick={onGoToCart}
          className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200"
        >
          Ver mi carrito
        </button>
      </div>
    </div>
  );
}