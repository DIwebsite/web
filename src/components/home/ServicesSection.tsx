import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mic, Video, Camera, Smartphone } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'DI Media',
    description: 'Professional audio production, event livestreaming, and sound engineering services',
    icon: Mic,
    image: 'https://images.pexels.com/photos/1983032/pexels-photo-1983032.jpeg',
    link: '/services/media',
    color: 'bg-blue-500'
  },
  {
    id: 2,
    title: 'DI Films',
    description: 'Cinematic videography, documentaries, and music video production',
    icon: Video,
    image: 'https://images.pexels.com/photos/2608513/pexels-photo-2608513.jpeg',
    link: '/services/films',
    color: 'bg-red-500'
  },
  {
    id: 3,
    title: 'DI Pictures',
    description: 'Event photography, portraits, product shoots, and corporate photography',
    icon: Camera,
    image: 'https://images.pexels.com/photos/1260803/pexels-photo-1260803.jpeg',
    link: '/services/pictures',
    color: 'bg-green-500'
  },
  {
    id: 4,
    title: 'DI Digital',
    description: 'Digital marketing, web development, social media management, and SEO',
    icon: Smartphone,
    image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg',
    link: '/services/digital',
    color: 'bg-purple-500'
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From multimedia production to digital marketing, we offer comprehensive solutions 
            to bring your creative vision to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Link to={service.link}>
                <div className="relative overflow-hidden rounded-xl shadow-lg bg-white">
                  <div
                    className="h-48 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                    style={{ 
                      backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${service.image})` 
                    }}
                  >
                    <div className="absolute top-4 left-4">
                      <div className={`w-12 h-12 ${service.color} rounded-lg flex items-center justify-center`}>
                        <service.icon className="text-white" size={24} />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="mt-4 flex items-center text-purple-600 group-hover:text-purple-700 transition-colors">
                      <span className="font-medium">Learn More</span>
                      <svg 
                        className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};