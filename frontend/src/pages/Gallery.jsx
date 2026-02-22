import React, { useState } from 'react';
import { Camera, X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1729881881822-1daef4772bf8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwzfHxrYXJ0aW5nJTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0MHww&ixlib=rb-4.1.0&q=85',
      title: 'Acción en pista',
      category: 'Competición'
    },
    {
      url: 'https://images.unsplash.com/photo-1638820371262-862f2a0bde6b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwzfHxtb3RvcnNwb3J0JTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0NHww&ixlib=rb-4.1.0&q=85',
      title: 'Motorsport profesional',
      category: 'Equipo'
    },
    {
      url: 'https://images.unsplash.com/photo-1638820371343-53450bb1569c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwxfHxtb3RvcnNwb3J0JTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0NHww&ixlib=rb-4.1.0&q=85',
      title: 'En el circuito',
      category: 'Competición'
    },
    {
      url: 'https://images.unsplash.com/photo-1728487933621-7cee925c9505?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHw0fHxrYXJ0aW5nJTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0MHww&ixlib=rb-4.1.0&q=85',
      title: 'Competición intensa',
      category: 'Competición'
    },
    {
      url: 'https://images.pexels.com/photos/5640501/pexels-photo-5640501.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Trabajo en equipo',
      category: 'Equipo'
    },
    {
      url: 'https://images.pexels.com/photos/5640511/pexels-photo-5640511.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Preparación del kart',
      category: 'Taller'
    },
    {
      url: 'https://images.unsplash.com/photo-1728487899869-933ee5f2b325?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNTl8MHwxfHNlYXJjaHwxfHxrYXJ0aW5nJTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0MHww&ixlib=rb-4.1.0&q=85',
      title: 'Instalaciones',
      category: 'Circuito'
    },
    {
      url: 'https://images.pexels.com/photos/7459696/pexels-photo-7459696.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Centro de entrenamiento',
      category: 'Instalaciones'
    },
    {
      url: 'https://images.pexels.com/photos/7459690/pexels-photo-7459690.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Preparación física',
      category: 'Entrenamiento'
    },
    {
      url: 'https://images.unsplash.com/photo-1638820371370-da1816ec56af?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHw0fHxtb3RvcnNwb3J0JTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0NHww&ixlib=rb-4.1.0&q=85',
      title: 'Velocidad máxima',
      category: 'Competición'
    },
    {
      url: 'https://images.unsplash.com/photo-1638820371354-17dfe5c146ac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwyfHxtb3RvcnNwb3J0JTIwcmFjaW5nfGVufDB8fHx8MTc3MTc2NDU0NHww&ixlib=rb-4.1.0&q=85',
      title: 'Acción extrema',
      category: 'Competición'
    },
    {
      url: 'https://images.pexels.com/photos/235333/pexels-photo-235333.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
      title: 'Espíritu competitivo',
      category: 'Competición'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden" data-testid="gallery-hero">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 animate-slide-in-up">
            <Camera className="mx-auto mb-6 text-green-600 animate-pulse-slow" size={64} />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-shadow-racing">
              <span className="text-green-600">Galería</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Momentos inolvidables de nuestras competiciones y entrenamientos
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-gray-900" data-testid="gallery-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg racing-card cursor-pointer aspect-video"
                onClick={() => setSelectedImage(image)}
                data-testid={`gallery-image-${index}`}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-white font-bold text-lg mb-1">{image.title}</h3>
                    <p className="text-green-400 text-sm">{image.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          data-testid="lightbox-modal"
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-green-600 transition-colors"
            onClick={() => setSelectedImage(null)}
            data-testid="close-lightbox-btn"
          >
            <X size={32} />
          </button>
          <div className="max-w-6xl w-full">
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="text-center mt-6">
              <h3 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h3>
              <p className="text-green-400">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-20 bg-gradient-racing" data-testid="social-cta">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Camera className="mx-auto mb-6 text-white" size={56} />
          <h2 className="text-4xl font-bold text-white mb-6">
            Síguenos en Redes Sociales
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Mantente al día con todas nuestras competiciones, entrenamientos y momentos especiales
          </p>
          <div className="flex justify-center space-x-4">
            <a href="#" className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-bold transition-all">
              Instagram
            </a>
            <a href="#" className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-bold transition-all">
              Facebook
            </a>
            <a href="#" className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-bold transition-all">
              YouTube
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
