import React, { useEffect, useState } from 'react';
import { Users, Trophy, Star, Linkedin, Instagram, Twitter } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Team = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const response = await axios.get(`${API}/team`);
        setTeam(response.data);
      } catch (error) {
        console.error('Error fetching team:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);

  const getRoleColor = (role) => {
    if (role.includes('Director')) return 'bg-green-600';
    if (role.includes('Piloto')) return 'bg-blue-600';
    if (role.includes('Entrenador')) return 'bg-green-600';
    if (role.includes('Mecánico')) return 'bg-yellow-600';
    if (role.includes('Preparador') || role.includes('Nutricionista')) return 'bg-purple-600';
    return 'bg-gray-600';
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden" data-testid="team-hero">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 animate-slide-in-up">
            <Users className="mx-auto mb-6 text-green-600 animate-pulse-slow" size={64} />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow-racing">
              Nuestro <span className="text-green-600">Equipo</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Profesionales apasionados dedicados a la excelencia en el motorsport
            </p>
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-16 bg-gradient-racing" data-testid="team-stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-white mb-2">{team.length}</div>
              <div className="text-green-100">Miembros del Equipo</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">
                {team.reduce((sum, member) => sum + member.achievements_count, 0)}
              </div>
              <div className="text-green-100">Logros Colectivos</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">15+</div>
              <div className="text-green-100">Años de Experiencia</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 bg-gray-900" data-testid="team-members">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Conoce al Equipo</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Profesionales que han sido o son pilotos de alto nivel en competiciones nacionales e internacionales
            </p>
          </div>

          {loading ? (
            <div className="text-center text-gray-400">Cargando equipo...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card 
                  key={member.id}
                  className="bg-gray-800 border-gray-700 racing-card hover:border-green-600 h-full flex flex-col"
                  data-testid={`team-member-${index}`}
                >
                  <CardHeader className="text-center">
                    <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-green-600">
                      <AvatarImage src={member.photo_url || `https://images.pexels.com/photos/11661514/pexels-photo-11661514.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940`} />
                      <AvatarFallback className="bg-green-600 text-white text-2xl font-bold">
                        {getInitials(member.name)}
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-white text-2xl">{member.name}</CardTitle>
                    <CardDescription>
                      <Badge className={`${getRoleColor(member.role)} text-white mt-2`}>
                        {member.role}
                      </Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-gray-300 mb-4 flex-1">{member.bio}</p>
                    
                    {member.achievements_count > 0 && (
                      <div className="flex items-center justify-center space-x-2 mb-4 text-yellow-500">
                        <Trophy size={20} />
                        <span className="font-semibold">{member.achievements_count} Logros</span>
                      </div>
                    )}

                    {member.specialties && member.specialties.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-gray-400 flex items-center">
                          <Star className="mr-2 text-green-600" size={16} />
                          Especialidades:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {member.specialties.map((specialty, idx) => (
                            <Badge key={idx} variant="outline" className="border-gray-600 text-gray-400 text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {member.social_links && (
                      <div className="flex justify-center space-x-3 mt-4 pt-4 border-t border-gray-700">
                        {member.social_links.linkedin && (
                          <a href={member.social_links.linkedin} className="text-gray-400 hover:text-green-600 transition-colors">
                            <Linkedin size={20} />
                          </a>
                        )}
                        {member.social_links.instagram && (
                          <a href={member.social_links.instagram} className="text-gray-400 hover:text-green-600 transition-colors">
                            <Instagram size={20} />
                          </a>
                        )}
                        {member.social_links.twitter && (
                          <a href={member.social_links.twitter} className="text-gray-400 hover:text-green-600 transition-colors">
                            <Twitter size={20} />
                          </a>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-950 relative" data-testid="values-section">
        <div className="absolute inset-0 bg-racing-pattern opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">
            La Fuerza de un Equipo Unido
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Cada miembro de MQZ Competición aporta su experiencia, pasión y dedicación para 
            crear un ambiente de excelencia donde los pilotos pueden desarrollar todo su potencial.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="font-bold text-white mb-2">Experiencia</h3>
              <p className="text-gray-400 text-sm">Pilotos y técnicos con historial probado en competición</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-4xl mb-3">💪</div>
              <h3 className="font-bold text-white mb-2">Compromiso</h3>
              <p className="text-gray-400 text-sm">Dedicación total al desarrollo y éxito de cada piloto</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-4xl mb-3">❤️</div>
              <h3 className="font-bold text-white mb-2">Familia</h3>
              <p className="text-gray-400 text-sm">Un ambiente cercano donde todos trabajan como una familia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-20 bg-gradient-racing" data-testid="join-cta">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="mx-auto mb-6 text-white" size={56} />
          <h2 className="text-4xl font-bold text-white mb-6">
            ¿Quieres formar parte del equipo?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Si compartes nuestra pasión por el motorsport y buscas un equipo profesional 
            que te ayude a alcanzar tus metas, contáctanos
          </p>
          <a href="/contacto">
            <button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105" data-testid="join-contact-btn">
              Contacta con Nosotros
            </button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Team;
