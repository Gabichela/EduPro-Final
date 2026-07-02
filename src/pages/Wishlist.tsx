import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom'; // IMPORTACIÓN AGREGADA
import CartModal from '../components/CartModal'; // IMPORTACIÓN AGREGADA

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false); // ESTADO DEL MODAL
  const [selectedCourse, setSelectedCourse] = useState<any>(null); // PARA EL MODAL
  const navigate = useNavigate();

  useEffect(() => { fetchWishlist(); }, []);

  const fetchWishlist = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase.from('wishlist').select('id, courses(id, title, price, image_url)').eq('user_id', user.id);
    if (data) setWishlistItems(data);
  };

  const addToCart = async (course: any) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Inicia sesión primero");
    
    const { error } = await supabase.from('cart').insert([{ user_id: user.id, course_id: course.id }]);
    
    if (!error) {
      setSelectedCourse(course); // Preparamos el curso para el modal
      setShowModal(true); // Abrimos el modal
    } else {
      alert("Error al añadir al carrito");
    }
  };

  const removeFromWishlist = async (id: number) => {
    await supabase.from('wishlist').delete().eq('id', id);
    setWishlistItems(wishlistItems.filter(i => i.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 flex items-center gap-2">
        <Heart className="fill-red-500 text-red-500" /> Mi Lista de Deseos
      </h1>
      
      {wishlistItems.map((item: any) => (
        <Card key={item.id} className="mb-4">
          <CardContent className="flex justify-between items-center p-6">
            <div>
              <h3 className="font-bold text-xl">{item.courses.title}</h3>
              <p className="text-indigo-600 font-semibold">${item.courses.price}</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => addToCart(item.courses)} className="flex items-center gap-2">
                <ShoppingBag size={16} /> Añadir
              </Button>
              <Button variant="ghost" onClick={() => removeFromWishlist(item.id)} className="text-red-500">
                <Trash2 size={16} />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* RENDERIZADO DEL MODAL */}
      {showModal && (
        <CartModal 
          course={selectedCourse} 
          onClose={() => setShowModal(false)} 
          onGoToCart={() => navigate('/cart')} 
        />
      )}
    </div>
  );
}