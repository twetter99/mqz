import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Target, Users, Calendar } from 'lucide-react';
import { Button } from '../components/ui/button';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { StatSkeleton } from '../components/Skeleton';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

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
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const y1Spring = useSpring(y1, springConfig);

  const stats = [
    { number: '4', label: 'Campeonatos', icon: Trophy },
    { number: '7', label: 'Pilotos activos', icon: Users },
    { number: '2', label: 'Categorías', icon: Target },
    { number: '2018', label: 'Establecido', icon: Calendar },
  ];

  const services = [
    {
      number: '01',
      title: 'Preparación Técnica',
      description: 'Mecánica de competición, puesta a punto de chasis y motor. Cada kart sale del box en condiciones óptimas.'
    },
    {
      number: '02',
      title: 'Ingeniería de Datos',
      description: 'Análisis de telemetría, gestión de neumáticos y estrategia de carrera basada en datos reales.'
    },
    {
      number: '03',
      title: 'Mentoría de Piloto',
      description: 'Coaching individualizado con pilotos y técnicos experimentados. Vídeo análisis y debriefing post-carrera.'
    },
    {
      number: '04',
      title: 'Logística Integral',
      description: 'Transporte, paddock y gestión completa del programa de carreras. Tú solo te preocupas de pilotar.'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        data-testid="hero-section"
      >
        {/* Glow Effects */}
        <motion.div 
          className="glow-green top-1/4 left-1/4"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Background */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: y1Spring }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black z-10"></div>
          <motion.img
            src="https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/wfhpq7pl_IMG_1370.heic"
            alt="MQZ Competición"
            className="w-full h-full object-cover opacity-40"
            style={{ scale }}
          />
        </motion.div>

        {/* Content */}
        <motion.div 
          className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center"
          style={{ opacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3 mb-8"
          >
            <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-300">Professional Karting Team · Est. 2018</span>
          </motion.div>

          <motion.h1 
            className="text-7xl md:text-8xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Nace para <span className="hero-text-green">ganar.</span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Equipo de karting de alta competición basado en Meco, Madrid.<br/>
            Preparación técnica, mentoría y desarrollo integral del piloto.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <Link to="/equipo">
              <Button 
                size="lg" 
                className="bg-green-600 hover:bg-green-500 text-white text-lg px-10 py-7 rounded-full transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-green-600/50"
              >
                Conoce el equipo
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link to="/servicios">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white/20 text-white hover:bg-white/10 text-lg px-10 py-7 rounded-full backdrop-blur-sm transition-all duration-500"
              >
                Nuestros servicios
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-20 relative bg-black border-y border-white/5" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <FadeInWhenVisible key={index} delay={index * 0.1}>
                <motion.div 
                  className="text-center"
                  whileHover={{ y: -5 }}
                >
                  <div className="text-5xl md:text-6xl font-bold mb-2 hero-text-green">{stat.number}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-black" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <FadeInWhenVisible>
            <div className="mb-16">
              <div className="text-green-600 text-sm font-semibold mb-4">/ Lo que hacemos</div>
              <h2 className="text-5xl md:text-6xl font-bold">
                Todo lo que necesita<br/>un piloto <span className="hero-text-green">serio.</span>
              </h2>
            </div>
          </FadeInWhenVisible>

          <div className="space-y-6">
            {services.map((service, index) => (
              <FadeInWhenVisible key={index} delay={index * 0.1}>
                <motion.div
                  className="glass-card rounded-3xl p-8 md:p-10 hover:bg-white/10 transition-all duration-500"
                  whileHover={{ x: 10 }}
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="text-5xl font-bold text-green-600/20">{service.number}</div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                      <p className="text-gray-400 text-lg leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </motion.div>
              </FadeInWhenVisible>
            ))}
          </div>

          <FadeInWhenVisible delay={0.5}>
            <div className="text-center mt-16">
              <Link to="/servicios">
                <Button 
                  size="lg"
                  className="bg-transparent border-2 border-green-600 hover:bg-green-600 text-green-600 hover:text-white px-10 py-6 rounded-full text-lg transition-all duration-500"
                >
                  Ver todos los servicios
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* About Quote */}
      <section className="py-32 bg-gradient-mesh relative" data-testid="about-section">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
          <FadeInWhenVisible>
            <div className="glass-card rounded-3xl p-12 md:p-16">
              <div className="text-green-600 text-sm font-semibold mb-8">/ Quiénes somos</div>
              <h2 className="text-4xl md:text-5xl font-bold mb-12 leading-tight">
                El rendimiento no es una opción.<br/>Es nuestra única métrica.
              </h2>
              <blockquote className="border-l-4 border-green-600 pl-6 mb-8">
                <p className="text-xl md:text-2xl text-gray-300 italic mb-4">
                  "Llevamos años en el paddock y sabemos lo que separa a un piloto del resto: 
                  trabajo, datos y el equipo correcto detrás."
                </p>
                <footer className="text-green-600 font-semibold">— Sergio Márquez, Director Técnico</footer>
              </blockquote>
              <p className="text-lg text-gray-400 leading-relaxed mb-6">
                Desde 2018 formamos y competimos con pilotos de todas las edades. Nuestro método combina 
                preparación física, análisis técnico y mentoría personalizada para extraer el máximo de cada 
                piloto y cada kart.
              </p>
              <p className="text-green-600 font-semibold">
                Resultados consistentes. Metodología probada. Pasión por el motor.
              </p>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative bg-black" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <FadeInWhenVisible>
            <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              ¿Listo para el<br/>
              <span className="hero-text-green">siguiente nivel?</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 mb-12 font-light">
              Si quieres unirte al equipo o saber más, hablemos.
            </p>
            <Link to="/contacto">
              <Button 
                size="lg"
                className="bg-green-600 hover:bg-green-500 text-white text-xl px-12 py-8 rounded-full transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-green-600/50"
              >
                Habla con nosotros
                <ArrowRight className="ml-3" size={24} />
              </Button>
            </Link>
          </FadeInWhenVisible>
        </div>
      </section>
    </div>
  );
};

export default Home;
