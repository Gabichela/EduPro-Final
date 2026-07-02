import { ArrowLeft, Target, Users, Award, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export default function About() {
  const navigate = useNavigate();

  const values = [
    { icon: Target, title: 'Misión', description: 'Democratizar la educación de calidad.' },
    { icon: Users, title: 'Comunidad', description: 'Conectamos estudiantes y docentes.' },
    { icon: Award, title: 'Excelencia', description: 'Contenido de alta calidad.' },
    { icon: TrendingUp, title: 'Innovación', description: 'Tecnología para aprender mejor.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-blue-700 py-16 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <Button variant="ghost" onClick={() => navigate('/')} className="text-white">
            <ArrowLeft className="mr-2" /> Volver al inicio
          </Button>
          <h1 className="text-4xl font-bold mt-4">Sobre EduPro</h1>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">Nuestros Valores</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((v, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <v.icon className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="font-bold text-xl">{v.title}</h3>
                <p className="text-gray-600">{v.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}