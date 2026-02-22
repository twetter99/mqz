import React, { useEffect, useState } from 'react';
import { GraduationCap, Dumbbell, Apple, Trophy, Wrench, Users, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get(`${API}/services`);
        setServices(response.data);
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const iconMap = {
    GraduationCap,
    Dumbbell,
    Apple,
    Trophy,
    Wrench,
    Users
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden" data-testid="services-hero">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 animate-slide-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow-racing">
              Nuestros <span className="text-green-600">Servicios</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Programas integrales diseñados para llevar tu rendimiento al máximo nivel
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-900" data-testid="services-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center text-gray-400">Cargando servicios...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const IconComponent = iconMap[service.icon] || Trophy;
                return (
                  <Card 
                    key={service.id}
                    className="bg-gray-800 border-gray-700 racing-card hover:border-green-600 h-full"
                    data-testid={`service-card-${index}`}
                  >
                    <CardHeader>
                      <div className="w-14 h-14 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                        <IconComponent className="text-white" size={28} />
                      </div>
                      <CardTitle className="text-white text-2xl">{service.title}</CardTitle>
                      <CardDescription className="text-gray-400 text-base mt-2">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <h4 className="font-semibold text-green-500 mb-3">Incluye:</h4>
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start space-x-2">
                            <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={18} />
                            <span className="text-gray-300 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Metodología */}
      <section className="py-20 bg-gray-950 relative" data-testid="methodology-section">
        <div className="absolute inset-0 bg-racing-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Nuestra Metodología</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Un enfoque integral que combina técnica, física y estrategia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gray-800 rounded-lg racing-card border border-gray-700">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Evaluación</h3>
              <p className="text-gray-400">
                Análisis completo del nivel actual y objetivos del piloto
              </p>
            </div>

            <div className="text-center p-6 bg-gray-800 rounded-lg racing-card border border-gray-700">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Planificación</h3>
              <p className="text-gray-400">
                Programa personalizado de entrenamiento y competición
              </p>
            </div>

            <div className="text-center p-6 bg-gray-800 rounded-lg racing-card border border-gray-700">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Ejecución</h3>
              <p className="text-gray-400">
                Implementación del programa con seguimiento continuo
              </p>
            </div>

            <div className="text-center p-6 bg-gray-800 rounded-lg racing-card border border-gray-700">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                4
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Optimización</h3>
              <p className="text-gray-400">
                Ajustes constantes basados en resultados y datos
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Niveles de Formación */}
      <section className="py-20 bg-gray-900" data-testid="levels-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Niveles de Formación</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Programas adaptados a cada etapa del desarrollo del piloto
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-b from-gray-800 to-gray-900 border-gray-700 racing-card hover:border-green-600">
              <CardHeader>
                <Badge className="w-fit bg-green-600 mb-4">Iniciación</Badge>
                <CardTitle className="text-white text-2xl">Nivel Básico</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-gray-300">
                <p>• Primeros pasos en karting</p>
                <p>• Técnica básica de pilotaje</p>
                <p>• Familiarización con el kart</p>
                <p>• Seguridad en pista</p>
                <p>• Introducción a la competición</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-b from-gray-800 to-gray-900 border-gray-700 racing-card hover:border-green-600 transform md:scale-105">
              <CardHeader>
                <Badge className="w-fit bg-yellow-600 mb-4">Intermedio</Badge>
                <CardTitle className="text-white text-2xl">Nivel Competición</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-gray-300">
                <p>• Técnica avanzada de pilotaje</p>
                <p>• Estrategia de carrera</p>
                <p>• Análisis de datos y telemetría</p>
                <p>• Preparación física específica</p>
                <p>• Competiciones regionales/nacionales</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-b from-gray-800 to-gray-900 border-gray-700 racing-card hover:border-green-600">
              <CardHeader>
                <Badge className="w-fit bg-green-600 mb-4">Profesional</Badge>
                <CardTitle className="text-white text-2xl">Nivel Elite</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-gray-300">
                <p>• Optimización máxima del rendimiento</p>
                <p>• Preparación integral completa</p>
                <p>• Campeonatos nacionales/europeos</p>
                <p>• Desarrollo profesional</p>
                <p>• Transición a otras categorías</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-racing relative" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            ¿Quieres formar parte de MQZ Competición?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Contáctanos para obtener más información sobre nuestros programas y cómo podemos ayudarte a alcanzar tus objetivos
          </p>
          <a href="/contacto">
            <button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105" data-testid="cta-contact-btn">
              Solicitar Información
            </button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
