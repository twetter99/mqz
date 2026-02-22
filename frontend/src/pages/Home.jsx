import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '../components/ui/button';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [achievements, setAchievements] = useState([]);
  const [upcomingRace, setUpcomingRace] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [achievementsRes, racesRes] = await Promise.all([
          axios.get(`${API}/achievements`),
          axios.get(`${API}/races/upcoming`)
        ]);
        setAchievements(achievementsRes.data.slice(0, 3));
        if (racesRes.data.length > 0) {
          setUpcomingRace(racesRes.data[0]);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section - Estilo Apple */}
      <section className="relative min-h-screen flex items-center justify-center" data-testid="hero-section">
        {/* Glow Effects */}
        <div className="glow-green top-1/4 left-1/4 animate-glow"></div>
        <div className="glow-green top-1/2 right-1/4 animate-glow" style={{ animationDelay: '1s' }}></div>
        
        {/* Background Image con Parallax */}
        <div 
          className="absolute inset-0 z-0"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1729881881822-1daef4772bf8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwzfHxrYXJ0aW5nJTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0MHww&ixlib=rb-4.1.0&q=85"
            alt="Racing"
            className="w-full h-full object-cover opacity-30"
          />
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 text-center">
          <div className="animate-fade-in-up">
            <h1 className="hero-text mb-8">
              La excelencia
              <br />
              en <span className="hero-text-green">motorsport</span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-400 mb-12 max-w-3xl mx-auto font-light">
              Donde la velocidad se encuentra con la precisión. Donde los campeones nacen.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link to="/servicios">
                <Button 
                  size="lg" 
                  className="bg-green-600 hover:bg-green-500 text-white text-lg px-10 py-7 rounded-full transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-green-600/50"
                  data-testid="hero-services-btn"
                >
                  Descubre más
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white/20 text-white hover:bg-white/10 text-lg px-10 py-7 rounded-full backdrop-blur-sm transition-all duration-500"
                data-testid="hero-video-btn"
              >
                <Play className="mr-2" size={20} />
                Ver en acción
              </Button>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-float">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Glass Style */}
      <section className="py-32 relative" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '15+', label: 'Años de experiencia' },
              { number: '50+', label: 'Trofeos ganados' },
              { number: '100+', label: 'Pilotos entrenados' },
              { number: '25+', label: 'Carreras al año' }
            ].map((stat, index) => (
              <div 
                key={index}
                className="text-center glass-card rounded-3xl p-8 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`stat-${index}`}
              >
                <div className="text-5xl md:text-6xl font-bold mb-3 hero-text-green">{stat.number}</div>
                <div className="text-gray-400 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature 1 - Large Image Left */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-in-left">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1638820371262-862f2a0bde6b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwzfHxtb3RvcnNwb3J0JTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0NHww&ixlib=rb-4.1.0&q=85"
                  alt="Competición"
                  className="w-full h-[600px] object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
            </div>
            <div className="animate-slide-in-right">
              <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Competición de
                <br />
                <span className="hero-text-green">alto nivel</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Participamos en campeonatos nacionales y europeos con el equipo técnico más preparado. 
                Cada carrera es una oportunidad para demostrar excelencia.
              </p>
              <Link to="/palmares">
                <Button 
                  className="bg-transparent border-2 border-green-600 hover:bg-green-600 text-green-600 hover:text-white px-8 py-6 rounded-full text-lg transition-all duration-500"
                  data-testid="achievements-link-btn"
                >
                  Ver logros
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2 - Large Image Right */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 animate-slide-in-left">
              <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Formación
                <br />
                <span className="hero-text-green">integral</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                Primer equipo en España con departamento dedicado a preparación física y nutrición. 
                Desarrollamos campeones completos.
              </p>
              <Link to="/servicios">
                <Button 
                  className="bg-transparent border-2 border-green-600 hover:bg-green-600 text-green-600 hover:text-white px-8 py-6 rounded-full text-lg transition-all duration-500"
                  data-testid="services-link-btn"
                >
                  Nuestros servicios
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
            <div className="order-1 lg:order-2 animate-slide-in-right">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/7459696/pexels-photo-7459696.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="Training"
                  className="w-full h-[600px] object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Próxima Carrera - Destacada */}
      {upcomingRace && (
        <section className="py-32 relative bg-gradient-mesh" data-testid="upcoming-race-section">
          <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
            <div className="glass-card rounded-3xl p-12 md:p-16 animate-scale-in">
              <div className="inline-block bg-green-600 text-white px-6 py-2 rounded-full text-sm font-bold mb-6 animate-pulse">
                PRÓXIMA CARRERA
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {upcomingRace.event_name}
              </h2>
              <p className="text-xl text-gray-400 mb-6">
                {upcomingRace.circuit} • {upcomingRace.location}
              </p>
              <p className="text-2xl text-green-500 font-semibold mb-8">
                {new Date(upcomingRace.race_date).toLocaleDateString('es-ES', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </p>
              <Link to="/proximas-carreras">
                <Button 
                  size="lg"
                  className="bg-green-600 hover:bg-green-500 text-white px-10 py-6 rounded-full text-lg transition-all duration-500 transform hover:scale-105"
                  data-testid="view-calendar-btn"
                >
                  Ver calendario completo
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Final - Simple y Poderoso */}
      <section className="py-40 relative" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            ¿Listo para la
            <br />
            <span className="hero-text-green">grandeza?</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 font-light">
            Únete al equipo que está redefiniendo el motorsport
          </p>
          <Link to="/contacto">
            <Button 
              size="lg"
              className="bg-green-600 hover:bg-green-500 text-white text-xl px-12 py-8 rounded-full transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-green-600/50"
              data-testid="cta-contact-btn"
            >
              Contáctanos
              <ArrowRight className="ml-3" size={24} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
