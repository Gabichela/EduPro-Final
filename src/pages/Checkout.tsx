import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Lock, CreditCard } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const { items, total } = location.state || { items: [], total: 0 };

  const handleFinalPayment = async () => {
    setIsProcessing(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return alert("Debes iniciar sesión para finalizar la compra");

      // 1. Inscribir cada curso
      for (const item of items) {
        const { error: enrollError } = await supabase
          .from('enrollments')
          .insert([{ user_id: user.id, course_id: item.courses.id }]);

        if (enrollError) throw enrollError;
      }

      // 2. Limpiar carrito
      for (const item of items) {
        await supabase.from('cart').delete().eq('id', item.id);
      }

      // 3. Redirigir a la página de éxito pasando el nombre del curso como estado
      navigate('/purchase-success', { 
        state: { courseName: items[0]?.courses?.title || "tus nuevos cursos" } 
      });

    } catch (error) {
      console.error("Error al procesar la compra:", error);
      alert("Hubo un error al finalizar tu inscripción. Por favor intenta de nuevo.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
      {/* Columna Izquierda */}
      <div className="lg:col-span-2 space-y-8">
        <h1 className="text-3xl font-bold">Pagar</h1>
        
        <div>
          <h2 className="font-bold mb-4">Método de pago</h2>
          <div className="border rounded-xl p-6 space-y-4">
            <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-slate-50">
              <input type="radio" name="payment" defaultChecked />
              <CreditCard className="text-slate-600" />
              <span>Tarjeta de crédito/débito</span>
            </label>
            <div className="text-xs text-slate-500 flex items-center gap-1">
              <Lock size={12} /> Seguro y cifrado
            </div>
          </div>
        </div>
      </div>

      {/* Columna Derecha */}
      <div className="bg-slate-50 p-8 rounded-2xl h-fit border">
        <h2 className="text-2xl font-bold mb-6">Resumen del pedido</h2>
        <div className="space-y-4 mb-6">
          {items.map((item: any) => (
            <div key={item.id} className="flex justify-between">
              <span>{item.courses?.title}</span>
              <span className="font-bold">${item.courses?.price}</span>
            </div>
          ))}
        </div>
        <div className="border-t pt-4 mb-6">
          <div className="flex justify-between text-xl font-black">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
        <Button 
          onClick={handleFinalPayment} 
          disabled={isProcessing || items.length === 0}
          className="w-full bg-green-600 hover:bg-green-700 h-14 text-lg"
        >
          {isProcessing ? "Procesando..." : "Comprar ahora"}
        </Button>
        <p className="text-xs text-slate-400 mt-4 text-center">
          Al completar la compra, aceptas nuestras condiciones de uso.
        </p>
      </div>
    </div>
  );
}