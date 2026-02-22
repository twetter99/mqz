import React, { useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { GridSkeleton, CardSkeleton } from '../components/Skeleton';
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

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section - Minimalista */}
      <section className="relative pt-40 pb-32" data-testid="services-hero">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="animate-fade-in-up">
            <h1 className="hero-text mb-8">
              Servicios
            </h1>
            <p className="text-2xl md:text-3xl text-gray-400 max-w-3xl mx-auto font-light">
              Programas diseñados para la excelencia
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid - Glass Cards */}
      <section className="pb-32" data-testid="services-grid">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {loading ? (
            <GridSkeleton count={6} SkeletonComponent={CardSkeleton} columns={3} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div 
                  key={service.id}
                  className="glass-card rounded-3xl p-8 animate-scale-in group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  data-testid={`service-card-${index}`}
                >
                  <div className="w-16 h-16 bg-green-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600/30 transition-all duration-500">
                    <div className="text-4xl">{['🎓', '💪', '🍎', '🏆', '🔧', '👥'][index]}</div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3 pt-6 border-t border-white/10">
                    {service.features.slice(0, 4).map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={18} />
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Niveles Section - Minimalista */}
      <section className="py-32 bg-gradient-mesh" data-testid="levels-section">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Tu camino hacia
            <br />
            <span className="hero-text-green">la cima</span>
          </h2>
          <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto font-light">
            Desde iniciación hasta profesional, te acompañamos en cada paso
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { level: 'Iniciación', color: 'green', items: ['Técnica básica', 'Seguridad', 'Primeras vueltas'] },
              { level: 'Competición', color: 'green', items: ['Estrategia', 'Telemetría', 'Campeonatos'] },
              { level: 'Elite', color: 'green', items: ['Máximo rendimiento', 'Europa', 'Profesional'] }
            ].map((tier, index) => (
              <div 
                key={index}
                className="glass-card rounded-3xl p-10 text-center hover:scale-105 transition-all duration-500"
                data-testid={`level-${index}`}
              >
                <Badge className="bg-green-600 text-white mb-6 text-base px-4 py-2">{tier.level}</Badge>
                <div className="space-y-4">
                  {tier.items.map((item, idx) => (
                    <p key={idx} className="text-gray-300">{item}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            Comienza hoy
          </h2>
          <p className="text-xl text-gray-400 mb-12 font-light">
            Contáctanos para más información sobre nuestros programas
          </p>
          <a href="/contacto">
            <button className="bg-green-600 hover:bg-green-500 text-white px-12 py-6 rounded-full text-lg font-semibold transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-green-600/50" data-testid="cta-contact-btn">
              Solicitar información
            </button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
