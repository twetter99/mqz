import React from 'react';
import { Target, Users, Award, Zap, Heart, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Excelencia',
      description: 'Buscamos la perfección en cada detalle, desde la preparación hasta la ejecución en pista'
    },
    {
      icon: Heart,
      title: 'Pasión',
      description: 'El motorsport es nuestra vida. Transmitimos esa pasión a cada piloto que forma parte del equipo'
    },
    {
      icon: Users,
      title: 'Trabajo en Equipo',
      description: 'El éxito individual es el resultado del trabajo colectivo de un equipo comprometido'
    },
    {
      icon: TrendingUp,
      title: 'Mejora Continua',
      description: 'Nunca dejamos de aprender y evolucionar para estar siempre a la vanguardia'
    },
    {
      icon: Award,
      title: 'Profesionalidad',
      description: 'Tratamos cada competición y cada piloto con el máximo nivel de profesionalismo'
    },
    {
      icon: Zap,
      title: 'Innovación',
      description: 'Implementamos las últimas tecnologías y metodologías de entrenamiento'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden" data-testid="about-hero">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 animate-slide-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow-racing">
              Sobre <span className="text-green-600">Nosotros</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Más que un equipo de competición, somos una familia dedicada a la excelencia en el motorsport
            </p>
          </div>
        </div>
      </section>

      {/* Historia */}
      <section className="py-20 bg-gray-900" data-testid="history-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-4xl font-bold mb-6">Nuestra Historia</h2>
              <div className="space-y-4 text-gray-300 text-lg">
                <p>
                  MQZ Competición nace de la pasión por el motorsport y el deseo de crear un equipo profesional 
                  que combinara la competición de alto nivel con la formación integral de pilotos.
                </p>
                <p>
                  Fundado por Vicente Márquez, piloto profesional con más de 15 años de experiencia en competiciones 
                  nacionales e internacionales, MQZ Competición se ha convertido en una referencia en el karting español.
                </p>
                <p>
                  Somos pioneros en España en contar con un departamento dedicado exclusivamente a la preparación 
                  física y nutrición para karting de competición, liderado por Álvaro González.
                </p>
                <p>
                  Nuestro equipo está formado por profesionales que han sido o son pilotos de alto nivel, 
                  lo que nos permite ofrecer una formación completa: técnica, física, mental y estratégica.
                </p>
              </div>
            </div>
            <div className="animate-slide-in-right">
              <img
                src="https://images.unsplash.com/photo-1638820371262-862f2a0bde6b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwzfHxtb3RvcnNwb3J0JTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0NHww&ixlib=rb-4.1.0&q=85"
                alt="MQZ Competición Team"
                className="rounded-lg shadow-2xl racing-card"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="py-20 bg-gray-950 relative" data-testid="mission-vision-section">
        <div className="absolute inset-0 bg-racing-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-br from-green-900/30 to-gray-800 border-green-600/50 racing-card">
              <CardHeader>
                <CardTitle className="text-3xl text-white flex items-center">
                  <Target className="mr-3 text-green-600" size={32} />
                  Nuestra Misión
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300 text-lg space-y-4">
                <p>
                  Formar y desarrollar pilotos de competición proporcionándoles las herramientas, 
                  el conocimiento y el apoyo necesario para alcanzar su máximo potencial.
                </p>
                <p>
                  Competir al más alto nivel en campeonatos nacionales e internacionales, 
                  representando la excelencia del motorsport español.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-800 to-green-900/30 border-green-600/50 racing-card">
              <CardHeader>
                <CardTitle className="text-3xl text-white flex items-center">
                  <Award className="mr-3 text-green-600" size={32} />
                  Nuestra Visión
                </CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300 text-lg space-y-4">
                <p>
                  Ser el equipo de referencia en la formación de pilotos de karting en España, 
                  reconocido por nuestra metodología integral y resultados en competición.
                </p>
                <p>
                  Expandir nuestro modelo de entrenamiento a otras disciplinas del motorsport 
                  y continuar siendo pioneros en innovación deportiva.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-gray-900" data-testid="values-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nuestros Valores</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Los principios que guían cada decisión y acción del equipo MQZ Competición
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card 
                key={index}
                className="bg-gray-800 border-gray-700 racing-card hover:border-green-600"
                data-testid={`value-card-${index}`}
              >
                <CardHeader>
                  <div className="w-14 h-14 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                    <value.icon className="text-white" size={28} />
                  </div>
                  <CardTitle className="text-white text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership */}
      <section className="py-20 bg-gradient-racing relative" data-testid="partnership-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Alianza Estratégica</h2>
            <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
              Contamos con una alianza estratégica con <span className="font-bold">AST Competition</span> para 
              ofrecer oportunidades de competición en automovilismo, extendiendo las posibilidades de nuestros 
              pilotos hacia categorías superiores del motorsport.
            </p>
            <div className="inline-block bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20">
              <p className="text-white text-lg">
                Esta colaboración permite a nuestros pilotos de karting dar el salto a la competición 
                en coches de carrera con el respaldo de dos equipos profesionales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Instalaciones */}
      <section className="py-20 bg-gray-950" data-testid="facilities-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Nuestras Instalaciones</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Contamos con acceso a las mejores instalaciones y circuitos de España
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-lg racing-card">
              <img
                src="https://images.unsplash.com/photo-1728487899869-933ee5f2b325?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwxfHxrYXJ0aW5nJTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0MHww&ixlib=rb-4.1.0&q=85"
                alt="Circuito"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Circuitos Profesionales</h3>
                  <p className="text-gray-300">Acceso a los mejores circuitos nacionales</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg racing-card">
              <img
                src="https://images.pexels.com/photos/7459696/pexels-photo-7459696.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Taller"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Taller Especializado</h3>
                  <p className="text-gray-300">Equipamiento técnico de última generación</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-lg racing-card">
              <img
                src="https://images.pexels.com/photos/7459690/pexels-photo-7459690.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Gimnasio"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Centro de Preparación</h3>
                  <p className="text-gray-300">Gimnasio y área de entrenamiento físico</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
