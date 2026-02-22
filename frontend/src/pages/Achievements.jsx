import React, { useEffect, useState, useRef } from 'react';
import { Trophy, Medal, Award, Star, Filter } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { motion, useInView } from 'framer-motion';
import { StatSkeleton, AchievementSkeleton } from '../components/Skeleton';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Animation wrapper
const FadeInWhenVisible = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
};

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
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative pt-40 pb-20" data-testid="achievements-hero">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Trophy className="mx-auto mb-6 text-yellow-500" size={64} />
            </motion.div>
            <h1 className="hero-text mb-8">
              Nuestro <span className="text-yellow-500">Palmarés</span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-400 max-w-3xl mx-auto font-light">
              Años de dedicación reflejados en cada trofeo
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Grid con animaciones */}
      <section className="py-16 bg-gradient-mesh" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {loading ? (
              <>
                <StatSkeleton />
                <StatSkeleton />
                <StatSkeleton />
                <StatSkeleton />
              </>
            ) : (
              stats.map((stat, index) => (
              <FadeInWhenVisible key={index} delay={index * 0.1}>
                <motion.div 
                  className="text-center glass-card rounded-3xl p-8"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                  data-testid={`stat-${index}`}
                >
                  <stat.icon className="mx-auto mb-4 text-yellow-500" size={40} />
                  <motion.div 
                    className="text-5xl font-bold text-white mb-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      type: "spring",
                      stiffness: 100,
                      delay: index * 0.1 
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-gray-400 font-medium text-sm">{stat.label}</div>
                </motion.div>
              </FadeInWhenVisible>
            ))
            )}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 sticky top-20 z-40 backdrop-blur-xl bg-black/80 border-b border-white/10" data-testid="filters-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-center space-x-2 flex-wrap gap-2">
            <Filter className="text-gray-400" size={20} />
            {categories.map((category, index) => (
              <motion.button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  filter === category
                    ? 'bg-green-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                data-testid={`filter-${category}`}
              >
                {category === 'all' ? 'Todos' : category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-32 relative" data-testid="timeline-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {loading ? (
            <div className="space-y-24">
              <div>
                <div className="flex items-center mb-12">
                  <div className="w-32 h-12 bg-white/5 rounded-lg animate-pulse mr-6" />
                  <div className="flex-1 h-1 bg-gradient-to-r from-yellow-500/20 to-transparent rounded-full" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <AchievementSkeleton />
                  <AchievementSkeleton />
                  <AchievementSkeleton />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-24">
              {Object.keys(achievementsByYear).sort((a, b) => b - a).map((year, yearIndex) => (
                <FadeInWhenVisible key={year} delay={yearIndex * 0.1}>
                  <div>
                    <motion.div 
                      className="flex items-center mb-12"
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    >
                      <motion.div 
                        className="text-5xl md:text-6xl font-bold text-yellow-500 mr-6"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                      >
                        {year}
                      </motion.div>
                      <div className="flex-1 h-1 bg-gradient-to-r from-yellow-500 via-green-600 to-transparent rounded-full"></div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {achievementsByYear[year].map((achievement, index) => (
                        <motion.div
                          key={achievement.id}
                          initial={{ opacity: 0, y: 50 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ 
                            duration: 0.5, 
                            delay: index * 0.1,
                            ease: [0.25, 0.46, 0.45, 0.94]
                          }}
                          whileHover={{ y: -10 }}
                        >
                          <Card 
                            className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-yellow-500/50 transition-all duration-500 h-full"
                            data-testid={`achievement-${year}-${index}`}
                          >
                            <CardHeader>
                              <div className="flex items-center justify-between mb-4">
                                {getPositionIcon(achievement.position)}
                                <Badge className={`${getPositionBadge(achievement.position)} text-white font-bold text-lg px-4 py-1`}>
                                  {achievement.position}
                                </Badge>
                              </div>
                              <CardTitle className="text-white text-xl">{achievement.title}</CardTitle>
                              <CardDescription>
                                <Badge variant="outline" className="border-green-600 text-green-500 mt-2">
                                  {achievement.category}
                                </Badge>
                              </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <p className="text-gray-300">{achievement.description}</p>
                              <div className="pt-3 border-t border-white/10">
                                <p className="text-green-500 font-semibold flex items-center">
                                  <Star className="mr-2" size={16} />
                                  {achievement.pilot_name}
                                </p>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </FadeInWhenVisible>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Achievements;
