import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { ButtonSpinner } from '../components/Skeleton';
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
      toast.success('¡Mensaje enviado! Nos pondremos en contacto pronto.');
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Error al enviar. Por favor, inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative pt-40 pb-20" data-testid="contact-hero">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="animate-fade-in-up">
            <h1 className="hero-text mb-8">
              Hablemos
            </h1>
            <p className="text-2xl md:text-3xl text-gray-400 max-w-3xl mx-auto font-light">
              Si quieres unirte al equipo, matricularte en la escuela o simplemente saber más, escríbenos.<br/>
              <span className="text-green-600">Respondemos en menos de 24h.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form - Centrado y Minimalista */}
      <section className="pb-32" data-testid="contact-content">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          {submitted ? (
            <div className="glass-card rounded-3xl p-16 text-center animate-scale-in" data-testid="success-message">
              <CheckCircle className="mx-auto mb-6 text-green-500" size={80} />
              <h3 className="text-4xl font-bold text-white mb-4">¡Mensaje enviado!</h3>
              <p className="text-xl text-gray-400">
                Gracias por contactarnos. Te responderemos pronto.
              </p>
            </div>
          ) : (
            <div className="glass-card rounded-3xl p-12 animate-scale-in">
              <form onSubmit={handleSubmit} className="space-y-8" data-testid="contact-form">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-gray-300 text-lg">Nombre</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-white/5 border-white/10 text-white text-lg py-6 rounded-xl focus:border-green-600 focus:ring-green-600"
                    placeholder="Tu nombre"
                    data-testid="name-input"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="email" className="text-gray-300 text-lg">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-white/5 border-white/10 text-white text-lg py-6 rounded-xl focus:border-green-600 focus:ring-green-600"
                    placeholder="tu@email.com"
                    data-testid="email-input"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="phone" className="text-gray-300 text-lg">Teléfono</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="bg-white/5 border-white/10 text-white text-lg py-6 rounded-xl focus:border-green-600 focus:ring-green-600"
                    placeholder="+34 XXX XXX XXX"
                    data-testid="phone-input"
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="message" className="text-gray-300 text-lg">Mensaje</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="bg-white/5 border-white/10 text-white text-lg p-6 rounded-xl focus:border-green-600 focus:ring-green-600 min-h-[200px]"
                    placeholder="Cuéntanos en qué podemos ayudarte..."
                    data-testid="message-input"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-600 hover:bg-green-500 text-white text-xl py-7 rounded-xl transition-all duration-500 transform hover:scale-105 shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                  data-testid="submit-btn"
                >
                  {loading ? (
                    <>
                      <ButtonSpinner size="md" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      Enviar mensaje
                      <Send className="ml-2" size={20} />
                    </>
                  )}
                </Button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Info de Contacto - Simple */}
      <section className="py-32 bg-gradient-mesh" data-testid="contact-info">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="w-20 h-20 bg-green-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Ubicación</h3>
              <p className="text-gray-400">Circuito de Meco, Madrid</p>
            </div>

            <div>
              <div className="w-20 h-20 bg-green-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Phone className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Teléfono</h3>
              <p className="text-gray-400">+34 670 751 363</p>
            </div>

            <div>
              <div className="w-20 h-20 bg-green-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Email</h3>
              <p className="text-gray-400">info@marquezcompeticion.com</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
