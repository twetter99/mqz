import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Users, Calendar, ArrowRight, CheckCircle, Target, Award, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [achievements, setAchievements] = useState([]);
  const [upcomingRace, setUpcomingRace] = useState(null);
  const [loading, setLoading] = useState(true);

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
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const stats = [
    { number: '15+', label: 'Años de Experiencia', icon: Target },
    { number: '50+', label: 'Trofeos Ganados', icon: Trophy },
    { number: '100+', label: 'Pilotos Entrenados', icon: Users },
    { number: '25+', label: 'Carreras al Año', icon: Calendar },
  ];

  const features = [
    {
      icon: Trophy,
      title: 'Competición Profesional',
      description: 'Participación en campeonatos nacionales y europeos con equipo técnico completo'
    },
    {
      icon: Users,
      title: 'Formación de Pilotos',
      description: 'Programa integral de entrenamiento desde iniciación hasta nivel profesional'
    },
    {
      icon: Zap,
      title: 'Preparación Física',
      description: 'Primer departamento especializado en preparación física para karting en España'
    },
    {
      icon: Award,
      title: 'Equipo Profesional',
      description: 'Staff completo de pilotos, entrenadores y técnicos con experiencia internacional'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section con animación */}
      <section 
        className="relative h-screen flex items-center justify-center overflow-hidden"
        data-testid="hero-section"
      >
        {/* Background Image con overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/80 to-transparent z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1729881881822-1daef4772bf8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwzfHxrYXJ0aW5nJTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0MHww&ixlib=rb-4.1.0&q=85"
            alt="Racing"
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-slide-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow-racing">
              <span className="text-white">MQZ </span>
              <span className="text-green-600">Competición</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Equipo Profesional de Motorsport | Excelencia en Competición y Formación de Pilotos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/servicios">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6" data-testid="hero-services-btn">
                  Nuestros Servicios
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link to="/contacto">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900 text-lg px-8 py-6" data-testid="hero-contact-btn">
                  Contacta con Nosotros
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Speed lines decorative */}
        <div className="absolute bottom-20 left-0 right-0 h-1 overflow-hidden">
          <div className="speed-lines"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-racing relative" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <stat.icon className="mx-auto mb-4 text-white" size={40} />
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-green-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900" data-testid="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">¿Por qué elegir MQZ Competición?</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              La excelencia en motorsport requiere dedicación, experiencia y un equipo profesional
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="bg-gray-800 border-gray-700 racing-card hover:border-green-600 transition-all"
                data-testid={`feature-card-${index}`}
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="text-white" size={24} />
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Próxima Carrera Destacada */}
      {upcomingRace && (
        <section className="py-20 bg-gray-950 relative overflow-hidden" data-testid="upcoming-race-section">
          <div className="absolute inset-0 bg-racing-pattern opacity-10"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="bg-gradient-to-r from-green-600 to-green-800 rounded-2xl p-8 md:p-12 shadow-2xl">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <div className="inline-block bg-white text-green-600 px-4 py-2 rounded-full text-sm font-bold mb-4">
                    PRÓXIMA CARRERA
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{upcomingRace.event_name}</h2>
                  <p className="text-green-100 text-lg mb-4">
                    {upcomingRace.circuit} | {upcomingRace.location}
                  </p>
                  <p className="text-white font-semibold">
                    {new Date(upcomingRace.race_date).toLocaleDateString('es-ES', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
                <Link to="/proximas-carreras">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600" data-testid="view-calendar-btn">
                    Ver Calendario Completo
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Recent Achievements */}
      <section className="py-20 bg-gray-900" data-testid="achievements-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Últimos Logros</h2>
            <p className="text-xl text-gray-400">Nuestros éxitos más recientes en competición</p>
          </div>

          {loading ? (
            <div className="text-center text-gray-400">Cargando...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {achievements.map((achievement, index) => (
                <Card 
                  key={achievement.id} 
                  className="bg-gray-800 border-gray-700 racing-card hover:border-green-600"
                  data-testid={`achievement-card-${index}`}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <Trophy className="text-green-600" size={32} />
                      <span className="text-3xl font-bold text-green-600">{achievement.position}</span>
                    </div>
                    <CardTitle className="text-white text-xl">{achievement.title}</CardTitle>
                    <CardDescription className="text-gray-400">{achievement.year} | {achievement.category}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 mb-2">{achievement.description}</p>
                    <p className="text-green-500 font-semibold">{achievement.pilot_name}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/palmares">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white" data-testid="view-all-achievements-btn">
                Ver Todos los Logros
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-racing relative" data-testid="cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            ¿Listo para impulsar tu carrera en el motorsport?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Únete al equipo profesional que está formando a los campeones del futuro
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contacto">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 text-lg px-8 py-6" data-testid="cta-contact-btn">
                Contacta con Nosotros
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link to="/servicios">
              <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-6" data-testid="cta-services-btn">
                Ver Servicios
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
