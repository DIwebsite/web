import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Camera, Heart, User, Building, Star, Image } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: 'Event Photography',
    description: 'Professional event photography capturing special moments, celebrations, and corporate gatherings with artistic flair.',
    price: 'From ₦100,000'
  },
  {
    icon: User,
    title: 'Portrait Sessions',
    description: 'Individual and group portrait photography with professional lighting and post-processing for stunning results.',
    price: 'From ₦50,000'
  },
  {
    icon: Image,
    title: 'Product Photography',
    description: 'High-quality product photography for e-commerce, marketing materials, and brand campaigns.',
    price: 'From ₦70,000'
  },
  {
    icon: Building,
    title: 'Corporate Photography',
    description: 'Professional corporate headshots, team photos, and business event photography for your organization.',
    price: 'From ₦80,000'
  }
];

const testimonials = [
  {
    name: 'Sarah & David',
    role: 'Wedding Couple',
    content: 'DI Pictures captured our wedding day beautifully. Every emotion, every detail was perfectly preserved. We couldn\'t be happier with the results.',
    rating: 5
  },
  {
    name: 'Tech Startup Lagos',
    role: 'CEO',
    content: 'The corporate headshots and product photography exceeded our expectations. Professional, creative, and delivered exactly what we needed for our brand.',
    rating: 5
  }
];

const projects = [
  {
    title: 'Elegant Wedding Photography',
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
    description: 'Beautiful wedding day captured with artistic vision',
    category: 'Wedding'
  },
  {
    title: 'Product Showcase',
    image: 'https://images.pexels.com/photos/3661188/pexels-photo-3661188.jpeg',
    description: 'Professional product photography for e-commerce',
    category: 'Product'
  },
  {
    title: 'Corporate Headshots',
    image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
    description: 'Executive portraits for company website',
    category: 'Corporate'
  }
];

export const PicturesPage: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 via-green-700 to-purple-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mr-4">
                  <Camera size={32} />
                </div>
                <h1 className="text-4xl md:text-6xl font-bold">DI Pictures</h1>
              </div>
              
              <p className="text-xl md:text-2xl font-light opacity-90 mb-8 leading-relaxed">
                Capturing moments with artistic vision and technical excellence. 
                From intimate portraits to grand events, we preserve memories that last a lifetime.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/booking"
                  className="bg-white text-green-700 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-center"
                >
                  Book a Session
                </Link>
                <Link
                  to="/portfolio"
                  className="border-2 border-white hover:bg-white hover:text-green-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  View Gallery
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.pexels.com/photos/1260803/pexels-photo-1260803.jpeg"
                  alt="Photography sample"
                  className="rounded-xl shadow-lg"
                />
                <img
                  src="https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg"
                  alt="Photography sample"
                  className="rounded-xl shadow-lg mt-8"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Photography Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional photography that captures the essence of every moment
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <service.icon size={24} className="text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <div className="text-green-600 font-semibold">{service.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photography Styles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Photography Approach
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every photo tells a story - we make sure it's beautifully told
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Natural & Candid',
                description: 'We capture authentic moments and genuine emotions, creating natural-looking photographs that tell real stories.',
                icon: '📸'
              },
              {
                title: 'Professional Lighting',
                description: 'Using professional lighting equipment and techniques to ensure every shot is perfectly illuminated.',
                icon: '💡'
              },
              {
                title: 'Creative Composition',
                description: 'Artistic composition and creative angles that transform ordinary moments into extraordinary photographs.',
                icon: '🎨'
              }
            ].map((approach, index) => (
              <motion.div
                key={approach.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center bg-white p-8 rounded-xl shadow-lg"
              >
                <div className="text-4xl mb-4">{approach.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{approach.title}</h3>
                <p className="text-gray-600 leading-relaxed">{approach.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Projects */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Featured Photography
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A glimpse into our diverse photography portfolio
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl shadow-lg">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                    <div className="text-white">
                      <span className="inline-block px-3 py-1 bg-green-600 rounded-full text-sm font-medium mb-2">
                        {project.category}
                      </span>
                      <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                      <p className="text-sm opacity-90">{project.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Happy Clients
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-lg"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-700 text-lg mb-4 italic">
                  "{testimonial.content}"
                </blockquote>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Capture Your Moments?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Let's create beautiful photographs that preserve your precious memories forever
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Book a Shoot
              </Link>
              <Link
                to="/rate-card"
                className="border-2 border-white hover:bg-white hover:text-green-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                View Packages
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};