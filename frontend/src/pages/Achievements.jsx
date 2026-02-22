import React, { useEffect, useState } from 'react';
import { Trophy, Medal, Award, Star, Filter } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Achievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const response = await axios.get(`${API}/achievements`);
        setAchievements(response.data);
      } catch (error) {
        console.error('Error fetching achievements:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAchievements();
  }, []);

  const getPositionBadge = (position) => {
    if (position === '1º') return 'bg-yellow-600';
    if (position === '2º') return 'bg-gray-400';
    if (position === '3º') return 'bg-orange-700';
    return 'bg-green-600';
  };

  const getPositionIcon = (position) => {
    if (position === '1º') return <Trophy className="text-yellow-400" size={32} />;
    if (position === '2º') return <Medal className="text-gray-400" size={32} />;
    if (position === '3º') return <Medal className="text-orange-400" size={32} />;
    return <Award className="text-green-400" size={32} />;
  };

  const filteredAchievements = filter === 'all' 
    ? achievements 
    : achievements.filter(a => a.category === filter);

  const categories = ['all', ...new Set(achievements.map(a => a.category))];
  const achievementsByYear = {};
  filteredAchievements.forEach(achievement => {
    if (!achievementsByYear[achievement.year]) {
      achievementsByYear[achievement.year] = [];
    }
    achievementsByYear[achievement.year].push(achievement);
  });

  const stats = [
    { 
      label: 'Títulos Nacionales', 
      value: achievements.filter(a => a.category === 'Nacional' && a.position === '1º').length,
      icon: Trophy
    },
    { 
      label: 'Podios Europeos', 
      value: achievements.filter(a => a.category === 'Europeo' && ['1º', '2º', '3º'].includes(a.position)).length,
      icon: Medal
    },
    { 
      label: 'Total de Logros', 
      value: achievements.length,
      icon: Award
    },
    { 
      label: 'Años Compitiendo', 
      value: new Set(achievements.map(a => a.year)).size,
      icon: Star
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section con animación especial */}
      <section className="relative pt-32 pb-20 overflow-hidden" data-testid="achievements-hero">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-900/20 via-red-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 animate-slide-in-up">
            <Trophy className="mx-auto mb-6 text-yellow-500 animate-pulse-slow" size={64} />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow-racing">
              Nuestro <span className="text-yellow-500">Palmarés</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Años de dedicación, esfuerzo y pasión reflejados en cada trofeo conquistado
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-racing relative" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`stat-${index}`}
              >
                <stat.icon className="mx-auto mb-4 text-white" size={40} />
                <div className="text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-green-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 bg-gray-900 sticky top-20 z-40 border-b border-gray-800" data-testid="filters-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-2 flex-wrap gap-2">
            <Filter className="text-gray-400" size={20} />
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filter === category
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
                data-testid={`filter-${category}`}
              >
                {category === 'all' ? 'Todos' : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-20 bg-gray-950 relative" data-testid="timeline-section">
        <div className="absolute inset-0 bg-racing-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {loading ? (
            <div className="text-center text-gray-400">Cargando logros...</div>
          ) : (
            <div className="space-y-16">
              {Object.keys(achievementsByYear).sort((a, b) => b - a).map((year, yearIndex) => (
                <div key={year} className="animate-slide-in-up" style={{ animationDelay: `${yearIndex * 0.1}s` }}>
                  <div className="flex items-center mb-8">
                    <div className="text-4xl font-bold text-green-600 mr-4">{year}</div>
                    <div className="flex-1 h-1 bg-gradient-to-r from-green-600 to-transparent"></div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {achievementsByYear[year].map((achievement, index) => (
                      <Card 
                        key={achievement.id}
                        className="bg-gray-800 border-gray-700 racing-card hover:border-yellow-600 transform hover:scale-105 transition-all"
                        data-testid={`achievement-${year}-${index}`}
                      >
                        <CardHeader>
                          <div className="flex items-center justify-between mb-4">
                            {getPositionIcon(achievement.position)}
                            <Badge className={`${getPositionBadge(achievement.position)} text-white font-bold text-lg px-3 py-1`}>
                              {achievement.position}
                            </Badge>
                          </div>
                          <CardTitle className="text-white text-xl">{achievement.title}</CardTitle>
                          <CardDescription className="text-gray-400">
                            <Badge variant="outline" className="border-green-600 text-green-500 mt-2">
                              {achievement.category}
                            </Badge>
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-gray-300">{achievement.description}</p>
                          <div className="pt-3 border-t border-gray-700">
                            <p className="text-green-500 font-semibold flex items-center">
                              <Star className="mr-2" size={16} />
                              {achievement.pilot_name}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && filteredAchievements.length === 0 && (
            <div className="text-center text-gray-400 py-20">
              <Trophy className="mx-auto mb-4 text-gray-600" size={48} />
              <p className="text-xl">No se encontraron logros en esta categoría</p>
            </div>
          )}
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-green-900/30" data-testid="legacy-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="mx-auto mb-6 text-yellow-500" size={56} />
          <h2 className="text-4xl font-bold text-white mb-6">
            Un Legado de Excelencia
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Cada trofeo representa horas de entrenamiento, dedicación y trabajo en equipo. 
            Nuestro palmarés no solo refleja victorias, sino el compromiso con la excelencia 
            y el desarrollo continuo de nuestros pilotos.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700">
              <div className="text-3xl font-bold text-yellow-500 mb-2">100%</div>
              <p className="text-gray-300">Dedicación y Compromiso</p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700">
              <div className="text-3xl font-bold text-yellow-500 mb-2">💪</div>
              <p className="text-gray-300">Trabajo en Equipo</p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700">
              <div className="text-3xl font-bold text-yellow-500 mb-2">🏆</div>
              <p className="text-gray-300">Pasión por la Victoria</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Achievements;
