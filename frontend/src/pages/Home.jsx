import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { StatSkeleton, CardSkeleton, ImageSkeleton } from '../components/Skeleton';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Component con animación al entrar en viewport
const FadeInWhenVisible = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
};

const Home = () => {
  const [achievements, setAchievements] = useState([]);
  const [upcomingRace, setUpcomingRace] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  // Parallax effects con diferentes velocidades
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  // Spring animation para suavidad
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const y1Spring = useSpring(y1, springConfig);
  const y2Spring = useSpring(y2, springConfig);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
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

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section con Parallax Cinematográfico */}
      <section 
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
        data-testid="hero-section"
      >
        {/* Glow Effects Animados */}
        <motion.div 
          className="glow-green top-1/4 left-1/4"
          style={{ y: y2Spring }}
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="glow-green top-1/2 right-1/4"
          style={{ y: y1Spring }}
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        
        {/* Background con Parallax */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: y1Spring }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black z-10"></div>
          <motion.img
            src="https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/wfhpq7pl_IMG_1370.heic"
            alt="MQZ Competición en evento"
            className="w-full h-full object-cover"
            style={{ scale }}
          />
        </motion.div>

        {/* Content con fade out al scroll */}
        <motion.div 
          className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center"
          style={{ opacity, y: y2Spring }}
        >
          <motion.h1 
            className="hero-text mb-8"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            La excelencia
            <br />
            en <span className="hero-text-green">motorsport</span>
          </motion.h1>
          
          <motion.p 
            className="text-2xl md:text-3xl text-gray-400 mb-12 max-w-3xl mx-auto font-light"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            Donde la velocidad se encuentra con la precisión
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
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
          </motion.div>

          {/* Scroll Indicator Animado */}
          <motion.div 
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="text-white/50" size={32} />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section con Scroll-triggered Animation */}
      <section className="py-32 relative bg-black" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {loading ? (
              // Skeleton loaders para stats
              <>
                <StatSkeleton />
                <StatSkeleton />
                <StatSkeleton />
                <StatSkeleton />
              </>
            ) : (
              [
                { number: '15+', label: 'Años de experiencia' },
                { number: '50+', label: 'Trofeos ganados' },
                { number: '100+', label: 'Pilotos entrenados' },
                { number: '25+', label: 'Carreras al año' }
              ].map((stat, index) => (
              <FadeInWhenVisible key={index} delay={index * 0.1}>
                <motion.div 
                  className="text-center glass-card rounded-3xl p-8"
                  whileHover={{ scale: 1.05, y: -10 }}
                  transition={{ duration: 0.3 }}
                  data-testid={`stat-${index}`}
                >
                  <motion.div 
                    className="text-5xl md:text-6xl font-bold mb-3 hero-text-green"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-400 text-sm md:text-base">{stat.label}</div>
                </motion.div>
              </FadeInWhenVisible>
            ))
            )}
          </div>
        </div>
      </section>

      {/* Feature 1 - Kart en competición */}
      <FeatureSection
        image="https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/cc5ztt3l_IMG_1368.heic"
        title="Competición de"
        highlight="alto nivel"
        description="Participamos en campeonatos nacionales y europeos con el equipo técnico más preparado."
        linkText="Ver logros"
        linkTo="/palmares"
        imageLeft={true}
      />

      {/* Feature 2 - Trabajo técnico */}
      <FeatureSection
        image="https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/yrkmv566_IMG_1369.heic"
        title="Formación"
        highlight="integral"
        description="Primer equipo en España con departamento dedicado a preparación física y nutrición."
        linkText="Nuestros servicios"
        linkTo="/servicios"
        imageLeft={false}
      />

      {/* Próxima Carrera con Scroll Animation */}
      {upcomingRace && (
        <section className="py-32 relative bg-gradient-mesh" data-testid="upcoming-race-section">
          <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
            <FadeInWhenVisible>
              <motion.div 
                className="glass-card rounded-3xl p-12 md:p-16"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="inline-block bg-green-600 text-white px-6 py-2 rounded-full text-sm font-bold mb-6"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  PRÓXIMA CARRERA
                </motion.div>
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
              </motion.div>
            </FadeInWhenVisible>
          </div>
        </section>
      )}

      {/* CTA Final con Reveal Animation */}
      <section className="py-40 relative" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <FadeInWhenVisible>
            <motion.h2 
              className="text-5xl md:text-7xl font-bold mb-8 leading-tight"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              ¿Listo para la
              <br />
              <span className="hero-text-green">grandeza?</span>
            </motion.h2>
            <motion.p 
              className="text-xl md:text-2xl text-gray-400 mb-12 font-light"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Únete al equipo que está redefiniendo el motorsport
            </motion.p>
            <Link to="/contacto">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  size="lg"
                  className="bg-green-600 hover:bg-green-500 text-white text-xl px-12 py-8 rounded-full transition-all duration-500 shadow-2xl hover:shadow-green-600/50"
                  data-testid="cta-contact-btn"
                >
                  Contáctanos
                  <ArrowRight className="ml-3" size={24} />
                </Button>
              </motion.div>
            </Link>
          </FadeInWhenVisible>
        </div>
      </section>
    </div>
  );
};

// Component reutilizable para secciones con imagen
// Component reutilizable para secciones con imagen
const FeatureSection = ({ image, title, highlight, description, linkText, linkTo, imageLeft }) => {
  const ref = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const textY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={ref} className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${!imageLeft ? 'lg:flex-row-reverse' : ''}`}>
          <motion.div 
            className={imageLeft ? 'order-1' : 'order-2 lg:order-1'}
            style={{ y: imageY }}
          >
            <FadeInWhenVisible>
              <motion.div 
                className="relative rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
              >
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-white/5 animate-pulse" />
                )}
                <img
                  src={image}
                  alt={title}
                  className={`w-full h-[600px] object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onLoad={() => setImageLoaded(true)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </motion.div>
            </FadeInWhenVisible>
          </motion.div>
          
          <motion.div 
            className={imageLeft ? 'order-2' : 'order-1 lg:order-2'}
            style={{ y: textY }}
          >
            <FadeInWhenVisible delay={0.2}>
              <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                {title}
                <br />
                <span className="hero-text-green">{highlight}</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                {description}
              </p>
              <Link to={linkTo}>
                <motion.div
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Button 
                    className="bg-transparent border-2 border-green-600 hover:bg-green-600 text-green-600 hover:text-white px-8 py-6 rounded-full text-lg transition-all duration-500"
                  >
                    {linkText}
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </motion.div>
              </Link>
            </FadeInWhenVisible>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
