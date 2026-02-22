import React, { useState } from 'react';
import { Camera, X } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      url: 'https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/cc5ztt3l_IMG_1368.heic',
      title: 'Kart de competición MQZ',
      category: 'Equipamiento'
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/wfhpq7pl_IMG_1370.heic',
      title: 'Paddock del equipo',
      category: 'Competición'
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/yrkmv566_IMG_1369.heic',
      title: 'Trabajo técnico',
      category: 'Taller'
    },
    {
      url: 'https://customer-assets.emergentagant.com/job_vigorous-vaughan-2/artifacts/shk6emfy_IMG_1367.heic',
      title: 'Setup completo',
      category: 'Logística'
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/ycfqen4d_IMG_1371.heic',
      title: 'Camión del equipo',
      category: 'Logística'
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/wfhpq7pl_IMG_1370.heic',
      title: 'En el circuito',
      category: 'Competición'
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/cc5ztt3l_IMG_1368.heic',
      title: 'Kart preparado',
      category: 'Equipamiento'
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/yrkmv566_IMG_1369.heic',
      title: 'Mecánica de precisión',
      category: 'Taller'
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_vigorous-vaughan-2/artifacts/shk6emfy_IMG_1367.heic',
      title: 'Día de carrera',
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
