import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32" data-testid="about-hero">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="animate-fade-in-up">
            <h1 className="hero-text mb-8">
              Sobre nosotros
            </h1>
            <p className="text-2xl md:text-3xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
              Más que un equipo. Una familia dedicada a la excelencia
            </p>
          </div>
        </div>
      </section>

      {/* Historia - Gran Imagen */}
      <section className="pb-32" data-testid="history-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="rounded-3xl overflow-hidden mb-16 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1638820371262-862f2a0bde6b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwzfHxtb3RvcnNwb3J0JTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0NHww&ixlib=rb-4.1.0&q=85"
              alt="Team"
              className="w-full h-[600px] object-cover"
            />
          </div>
          
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Nuestra historia
            </h2>
            <div className="space-y-6 text-xl text-gray-400 font-light leading-relaxed">
              <p>
                MQZ Competición nace de la pasión por el motorsport y el deseo de crear 
                un equipo profesional que combinara la competición de alto nivel con 
                la formación integral de pilotos.
              </p>
              <p>
                Fundado por Vicente Márquez, piloto profesional con más de 15 años de experiencia, 
                nos hemos convertido en referencia del karting español.
              </p>
              <p>
                Somos pioneros en España en contar con un departamento dedicado exclusivamente 
                a la preparación física y nutrición para karting de competición.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Misión y Visión - Cards Grandes */}
      <section className="py-32 bg-gradient-mesh" data-testid="mission-vision-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="glass-card rounded-3xl p-12 hover:scale-105 transition-all duration-500">
              <h3 className="text-4xl font-bold text-white mb-6">Misión</h3>
              <p className="text-xl text-gray-400 font-light leading-relaxed">
                Formar y desarrollar pilotos proporcionándoles las herramientas y el apoyo 
                necesario para alcanzar su máximo potencial.
              </p>
            </div>

            <div className="glass-card rounded-3xl p-12 hover:scale-105 transition-all duration-500">
              <h3 className="text-4xl font-bold text-white mb-6">Visión</h3>
              <p className="text-xl text-gray-400 font-light leading-relaxed">
                Ser el equipo de referencia en formación de pilotos en España, 
                reconocidos por nuestra metodología integral y resultados.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores - Grid Simple */}
      <section className="py-32" data-testid="values-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="text-5xl md:text-6xl font-bold mb-20 text-center">
            Nuestros <span className="hero-text-green">valores</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { icon: '🎯', title: 'Excelencia', desc: 'Perfección en cada detalle' },
              { icon: '❤️', title: 'Pasión', desc: 'El motorsport es nuestra vida' },
              { icon: '🤝', title: 'Equipo', desc: 'Juntos somos más fuertes' },
              { icon: '📈', title: 'Mejora', desc: 'Evolución constante' },
              { icon: '🏆', title: 'Profesionalidad', desc: 'Compromiso total' },
              { icon: '⚡', title: 'Innovación', desc: 'Siempre a la vanguardia' }
            ].map((value, index) => (
              <div 
                key={index}
                className="text-center group"
                data-testid={`value-${index}`}
              >
                <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-gray-400 text-lg">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instalaciones - Grid de Imágenes */}
      <section className="py-32 bg-gradient-mesh" data-testid="facilities-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="text-5xl md:text-6xl font-bold mb-20 text-center">
            Instalaciones <span className="hero-text-green">profesionales</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                url: 'https://images.unsplash.com/photo-1728487899869-933ee5f2b325?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwxfHxrYXJ0aW5nJTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0MHww&ixlib=rb-4.1.0&q=85',
                title: 'Circuitos profesionales'
              },
              {
                url: 'https://images.pexels.com/photos/7459696/pexels-photo-7459696.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
                title: 'Taller especializado'
              },
              {
                url: 'https://images.pexels.com/photos/7459690/pexels-photo-7459690.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
                title: 'Centro de entrenamiento'
              }
            ].map((facility, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-3xl h-96"
              >
                <img
                  src={facility.url}
                  alt={facility.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex items-end p-8">
                  <h3 className="text-2xl font-bold text-white">{facility.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
