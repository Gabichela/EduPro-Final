import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importamos useNavigate
import { supabase } from '../lib/supabase';
import { ShoppingBag, X, BookOpen } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Cart() {
  const [items, setItems] = useState<any[]>([]);
  const navigate = useNavigate(); // Hook para navegar

  useEffect(() => { fetchCart(); }, []);

  const fetchCart = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase
      .from('cart')
      .select('id, courses(id, title, price)')
      .eq('user_id', user.id);
    if (data) setItems(data);
  };

  const removeFromCart = async (cartId: number) => {
    await supabase.from('cart').delete().eq('id', cartId);
    setItems(items.filter(item => item.id !== cartId));
  };

  // Esta función ahora redirige a la página de checkout pasando los datos
  const goToCheckout = () => {
    navigate('/checkout', { state: { items, total } });
  };

  const total = items.reduce((acc, item) => acc + (item.courses?.price || 0), 0);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
        <ShoppingBag className="text-indigo-600" /> Tu Cesta
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista de productos */}
        <div className="lg:col-span-2 space-y-4">
          {items.length === 0 ? (
            <p className="text-slate-500">Tu cesta está vacía.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-xl border border-slate-200 flex justify-between items-center shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-indigo-50 rounded-lg flex items-center justify-center">
                    <BookOpen className="text-indigo-600" size={28} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{item.courses?.title}</h3>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-400 hover:text-red-500 flex items-center gap-1 text-sm mt-1 transition-colors"
                    >
                      <X size={14} /> Eliminar
                    </button>
                  </div>
                </div>
                <div className="font-black text-xl text-slate-900">${item.courses?.price}</div>
              </div>
            ))
          )}
        </div>

        {/* Resumen */}
        <div className="bg-slate-50 p-6 rounded-xl border h-fit">
          <h2 className="text-xl font-bold mb-4">Total</h2>
          <p className="text-4xl font-black mb-6">${total.toFixed(2)}</p>
          <Button 
            onClick={goToCheckout} 
            disabled={items.length === 0}
            className="w-full bg-indigo-600 hover:bg-indigo-700 h-12 text-lg"
          >
            Proceder a pagar
          </Button>
        </div>
      </div>
    </div>
  );
}