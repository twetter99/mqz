import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div>
            <div className="text-2xl font-bold mb-4">
              <span className="text-green-600">MQZ</span>
              <span className="text-white"> Competición</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Equipo profesional de motorsport dedicado a la excelencia en competición y formación de pilotos.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-green-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-green-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-green-600 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-green-600 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-white font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/sobre-nosotros" className="hover:text-green-600 transition-colors">Sobre Nosotros</Link></li>
              <li><Link to="/servicios" className="hover:text-green-600 transition-colors">Servicios</Link></li>
              <li><Link to="/palmares" className="hover:text-green-600 transition-colors">Palmarés</Link></li>
              <li><Link to="/equipo" className="hover:text-green-600 transition-colors">Equipo</Link></li>
              <li><Link to="/proximas-carreras" className="hover:text-green-600 transition-colors">Próximas Carreras</Link></li>
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="text-white font-semibold mb-4">Servicios</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-green-600 transition-colors cursor-pointer">Entrenamiento</span></li>
              <li><span className="hover:text-green-600 transition-colors cursor-pointer">Preparación Física</span></li>
              <li><span className="hover:text-green-600 transition-colors cursor-pointer">Nutrición</span></li>
              <li><span className="hover:text-green-600 transition-colors cursor-pointer">Competición</span></li>
              <li><span className="hover:text-green-600 transition-colors cursor-pointer">Coaching</span></li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin size={16} className="text-green-600 mt-1 flex-shrink-0" />
                <span>Valencia, España</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-green-600 flex-shrink-0" />
                <span>+34 XXX XXX XXX</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-green-600 flex-shrink-0" />
                <span>info@mqzcompeticion.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} MQZ Competición. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
