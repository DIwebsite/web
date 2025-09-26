import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mic, Video, Camera, Smartphone, ArrowRight } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'DI Media',
    description: 'Professional audio production, event livestreaming, LED screen rentals, and comprehensive sound engineering services for all your media needs.',
    icon: Mic,
    image: 'https://images.pexels.com/photos/1983032/pexels-photo-1983032.jpeg',
    link: '/services/media',
    features: ['Event Livestreaming', 'Professional Audio Production', 'LED Screen Rentals', 'Sound Engineering', 'Music Production']
  },
  {
    id: 2,
    title: 'DI Films',
    description: 'Cinematic videography, documentary production, music videos, and professional film services that tell compelling stories.',
    icon: Video,
    image: 'https://images.pexels.com/photos/2608513/pexels-photo-2608513.jpeg',
    link: '/services/films',
    features: ['Cinematic Videography', 'Documentary Production', 'Music Video Creation', 'Corporate Films', 'Event Coverage']
  },
  {
    id: 3,
    title: 'DI Pictures',
    description: 'Event photography, portrait sessions, product shoots, and corporate photography services with artistic vision and professional execution.',
    icon: Camera,
    image: 'https://images.pexels.com/photos/1260803/pexels-photo-1260803.jpeg',
    link: '/services/pictures',
    features: ['Event Photography', 'Portrait Sessions', 'Product Photography', 'Corporate Headshots', 'Wedding Photography']
  },
  {
    id: 4,
    title: 'DI Digital',
    description: 'Complete digital marketing solutions including web development, social media management, SEO optimization, and online advertising.',
    icon: Smartphone,
    image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg',
    link: '/services/digital',
    features: ['Web Development', 'Social Media Management', 'SEO Optimization', 'Online Advertising', 'Brand Strategy']
  }
];

export const ServicesOverview: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl font-light opacity-90 max-w-3xl mx-auto">
              Comprehensive multimedia and digital solutions designed to elevate your brand 
              and connect you with your audience
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/30 to-transparent"></div>
                    <div className="absolute top-6 left-6">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <service.icon size={32} className="text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    {service.title}
                  </h2>
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: featureIndex * 0.1 }}
                        className="flex items-center space-x-3"
                      >
                        <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  <Link
                    to={service.link}
                    className="inline-flex items-center bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg group"
                  >
                    Learn More
                    <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Let's discuss how our services can help bring your vision to life
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Book a Consultation
              </Link>
              <Link
                to="/portfolio"
                className="border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                View Our Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};