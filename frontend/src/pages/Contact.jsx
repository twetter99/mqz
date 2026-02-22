import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/contact`, formData);
      setSubmitted(true);
      toast.success('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.');
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Error al enviar el mensaje. Por favor, inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden" data-testid="contact-hero">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 animate-slide-in-up">
            <Mail className="mx-auto mb-6 text-green-600 animate-pulse-slow" size={64} />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow-racing">
              <span className="text-green-600">Contacto</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              ¿Tienes alguna pregunta? Estamos aquí para ayudarte
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-gray-900" data-testid="contact-content">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="bg-gray-800 border-gray-700 racing-card">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <MapPin className="mr-2 text-green-600" size={24} />
                    Ubicación
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300">
                  <p>Valencia, España</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Competimos en circuitos de toda España y Europa
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700 racing-card">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Phone className="mr-2 text-green-600" size={24} />
                    Teléfono
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300">
                  <p>+34 XXX XXX XXX</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Lunes a Viernes: 9:00 - 18:00
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700 racing-card">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Mail className="mr-2 text-green-600" size={24} />
                    Email
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-gray-300">
                  <p>info@mqzcompeticion.com</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Respondemos en menos de 24 horas
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-racing border-green-600">
                <CardContent className="pt-6">
                  <h3 className="font-bold text-white mb-2">Horario de Atención</h3>
                  <div className="space-y-1 text-green-100 text-sm">
                    <p>Lunes - Viernes: 9:00 - 18:00</p>
                    <p>Sábados: 10:00 - 14:00</p>
                    <p>Domingos: Cerrado</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white text-2xl">Envíanos un Mensaje</CardTitle>
                  <CardDescription className="text-gray-400">
                    Completa el formulario y nos pondremos en contacto contigo lo antes posible
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {submitted ? (
                    <div className="text-center py-12" data-testid="success-message">
                      <CheckCircle className="mx-auto mb-4 text-green-500" size={64} />
                      <h3 className="text-2xl font-bold text-white mb-2">¡Mensaje Enviado!</h3>
                      <p className="text-gray-400">
                        Gracias por contactarnos. Nos pondremos en contacto contigo pronto.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-gray-300">Nombre Completo *</Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="bg-gray-900 border-gray-700 text-white focus:border-green-600"
                          placeholder="Tu nombre"
                          data-testid="name-input"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-300">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="bg-gray-900 border-gray-700 text-white focus:border-green-600"
                          placeholder="tu@email.com"
                          data-testid="email-input"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-gray-300">Teléfono</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="bg-gray-900 border-gray-700 text-white focus:border-green-600"
                          placeholder="+34 XXX XXX XXX"
                          data-testid="phone-input"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-gray-300">Mensaje *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          required
                          value={formData.message}
                          onChange={handleChange}
                          className="bg-gray-900 border-gray-700 text-white focus:border-green-600 min-h-[150px]"
                          placeholder="Cuéntanos en qué podemos ayudarte..."
                          data-testid="message-input"
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 hover:bg-green-700 text-white text-lg py-6"
                        data-testid="submit-btn"
                      >
                        {loading ? (
                          'Enviando...'
                        ) : (
                          <>
                            Enviar Mensaje
                            <Send className="ml-2" size={20} />
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-950 relative" data-testid="faq-section">
        <div className="absolute inset-0 bg-racing-pattern opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Preguntas Frecuentes</h2>
            <p className="text-xl text-gray-400">Respuestas a las dudas más comunes</p>
          </div>

          <div className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">¿Qué nivel se necesita para unirse al equipo?</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                Aceptamos pilotos de todos los niveles, desde iniciación hasta profesionales. 
                Tenemos programas adaptados para cada etapa del desarrollo del piloto.
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">¿Qué incluyen los programas de entrenamiento?</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                Nuestros programas incluyen entrenamiento técnico en pista, preparación física y nutricional, 
                análisis de telemetría, coaching personalizado y participación en competiciones.
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">¿Dónde se realizan los entrenamientos?</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                Entrenamos en los principales circuitos de karting de España, principalmente en la zona de Valencia 
                y también en otros circuitos nacionales según el calendario de competiciones.
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">¿Cómo puedo solicitar más información?</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                Puedes contactarnos a través del formulario en esta página, por email a info@mqzcompeticion.com, 
                o llamando a nuestro teléfono. Estaremos encantados de resolver todas tus dudas.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
