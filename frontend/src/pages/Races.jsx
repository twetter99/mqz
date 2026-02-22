import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, Flag, Users, Clock, Navigation } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Races = () => {
  const [races, setRaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [countdown, setCountdown] = useState({});

  useEffect(() => {
    const fetchRaces = async () => {
      try {
        const response = await axios.get(`${API}/races`);
        setRaces(response.data);
      } catch (error) {
        console.error('Error fetching races:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRaces();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const newCountdown = {};
      races.forEach(race => {
        const now = new Date().getTime();
        const raceDate = new Date(race.race_date).getTime();
        const distance = raceDate - now;

        if (distance > 0) {
          const days = Math.floor(distance / (1000 * 60 * 60 * 24));
          const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((distance % (1000 * 60)) / 1000);
          
          newCountdown[race.id] = { days, hours, minutes, seconds };
        } else {
          newCountdown[race.id] = null;
        }
      });
      setCountdown(newCountdown);
    }, 1000);

    return () => clearInterval(timer);
  }, [races]);

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Europeo':
      case 'Internacional':
        return 'bg-blue-600';
      case 'Nacional':
        return 'bg-green-600';
      case 'Regional':
        return 'bg-green-600';
      default:
        return 'bg-gray-600';
    }
  };

  const upcomingRaces = races.filter(r => r.status === 'upcoming');
  const nextRace = upcomingRaces[0];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden" data-testid="races-hero">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 animate-slide-in-up">
            <Flag className="mx-auto mb-6 text-green-600 animate-pulse-slow" size={64} />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow-racing">
              Próximas <span className="text-green-600">Carreras</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Calendario de competiciones 2025 - Síguenos en cada circuito
            </p>
          </div>
        </div>
      </section>

      {/* Next Race Highlight con Countdown */}
      {nextRace && countdown[nextRace.id] && (
        <section className="py-20 bg-gradient-racing relative" data-testid="next-race-highlight">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <Badge className="bg-yellow-500 text-gray-900 font-bold mb-4 text-lg px-4 py-2">
                PRÓXIMA CARRERA
              </Badge>
            </div>

            <Card className="bg-gray-800/50 backdrop-blur-sm border-green-600 border-2">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-4xl text-white mb-2">{nextRace.event_name}</CardTitle>
                <CardDescription className="text-green-200 text-lg">
                  {nextRace.circuit} • {nextRace.location}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Countdown */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-white mb-2">{countdown[nextRace.id].days}</div>
                    <div className="text-green-200 text-sm uppercase">Días</div>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl font-bold text-white mb-2">{countdown[nextRace.id].hours}</div>
                    <div className="text-green-200 text-sm uppercase">Horas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl font-bold text-white mb-2">{countdown[nextRace.id].minutes}</div>
                    <div className="text-green-200 text-sm uppercase">Minutos</div>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl font-bold text-white mb-2">{countdown[nextRace.id].seconds}</div>
                    <div className="text-green-200 text-sm uppercase">Segundos</div>
                  </div>
                </div>

                {/* Race Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-700">
                  <div className="flex items-center space-x-3">
                    <Calendar className="text-green-500" size={24} />
                    <div>
                      <p className="text-gray-400 text-sm">Fecha</p>
                      <p className="text-white font-semibold">
                        {new Date(nextRace.race_date).toLocaleDateString('es-ES', { 
                          day: 'numeric', 
                          month: 'long', 
                          year: 'numeric' 
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className={`${getCategoryColor(nextRace.category)} text-white px-3 py-1`}>
                      {nextRace.category}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="text-green-500" size={24} />
                    <div>
                      <p className="text-gray-400 text-sm">Pilotos</p>
                      <p className="text-white font-semibold">{nextRace.pilots.length} competidores</p>
                    </div>
                  </div>
                </div>

                {nextRace.pilots.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-gray-700">
                    <p className="text-gray-400 text-sm mb-2">Pilotos participantes:</p>
                    <div className="flex flex-wrap gap-2">
                      {nextRace.pilots.map((pilot, index) => (
                        <Badge key={index} variant="outline" className="border-green-600 text-green-500">
                          {pilot}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* All Races Calendar */}
      <section className="py-20 bg-gray-900" data-testid="races-calendar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Calendario Completo</h2>
            <p className="text-xl text-gray-400">Todas nuestras competiciones programadas para esta temporada</p>
          </div>

          {loading ? (
            <div className="text-center text-gray-400">Cargando carreras...</div>
          ) : (
            <div className="space-y-6">
              {upcomingRaces.map((race, index) => (
                <Card 
                  key={race.id}
                  className="bg-gray-800 border-gray-700 racing-card hover:border-green-600 transform hover:scale-[1.02] transition-all"
                  data-testid={`race-card-${index}`}
                >
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      {/* Fecha */}
                      <div className="md:col-span-2 text-center md:text-left">
                        <div className="inline-block bg-green-600 rounded-lg p-4">
                          <div className="text-3xl font-bold text-white">
                            {new Date(race.race_date).getDate()}
                          </div>
                          <div className="text-sm text-green-100 uppercase">
                            {new Date(race.race_date).toLocaleDateString('es-ES', { month: 'short' })}
                          </div>
                        </div>
                      </div>

                      {/* Información principal */}
                      <div className="md:col-span-6">
                        <h3 className="text-2xl font-bold text-white mb-2">{race.event_name}</h3>
                        <div className="space-y-2">
                          <div className="flex items-center text-gray-400">
                            <Navigation className="mr-2 text-green-500" size={18} />
                            <span>{race.circuit}</span>
                          </div>
                          <div className="flex items-center text-gray-400">
                            <MapPin className="mr-2 text-green-500" size={18} />
                            <span>{race.location}, {race.country}</span>
                          </div>
                        </div>
                        {race.description && (
                          <p className="text-gray-400 mt-3">{race.description}</p>
                        )}
                      </div>

                      {/* Categoría y Countdown mini */}
                      <div className="md:col-span-4 text-center md:text-right space-y-3">
                        <Badge className={`${getCategoryColor(race.category)} text-white text-lg px-4 py-2`}>
                          {race.category}
                        </Badge>
                        {countdown[race.id] && (
                          <div className="text-gray-400 text-sm">
                            <Clock className="inline mr-1" size={14} />
                            En {countdown[race.id].days} días
                          </div>
                        )}
                        {race.pilots.length > 0 && (
                          <div className="flex flex-wrap gap-1 justify-center md:justify-end">
                            {race.pilots.slice(0, 3).map((pilot, idx) => (
                              <Badge key={idx} variant="outline" className="border-gray-600 text-gray-400 text-xs">
                                {pilot}
                              </Badge>
                            ))}
                            {race.pilots.length > 3 && (
                              <Badge variant="outline" className="border-gray-600 text-gray-400 text-xs">
                                +{race.pilots.length - 3}
                              </Badge>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {!loading && upcomingRaces.length === 0 && (
            <div className="text-center text-gray-400 py-20">
              <Calendar className="mx-auto mb-4 text-gray-600" size={48} />
              <p className="text-xl">No hay carreras programadas próximamente</p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-gray-950 relative" data-testid="info-section">
        <div className="absolute inset-0 bg-racing-pattern opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Flag className="mx-auto mb-6 text-green-600" size={56} />
          <h2 className="text-4xl font-bold text-white mb-6">
            Síguenos en cada carrera
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Mantente actualizado con nuestras competiciones a través de nuestras redes sociales. 
            Comparte la emoción de cada victoria con nosotros.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <Calendar className="mx-auto mb-3 text-green-600" size={32} />
              <h3 className="font-bold text-white mb-2">Calendario Dinámico</h3>
              <p className="text-gray-400 text-sm">Actualizaciones en tiempo real</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <Users className="mx-auto mb-3 text-green-600" size={32} />
              <h3 className="font-bold text-white mb-2">Nuestros Pilotos</h3>
              <p className="text-gray-400 text-sm">Siguiendo cada competición</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <Flag className="mx-auto mb-3 text-green-600" size={32} />
              <h3 className="font-bold text-white mb-2">Resultados en Vivo</h3>
              <p className="text-gray-400 text-sm">Cobertura completa</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Races;
