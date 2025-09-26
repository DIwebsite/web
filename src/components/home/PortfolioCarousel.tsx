import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const portfolioItems = [
  {
    id: 1,
    title: 'Corporate Event Production',
    category: 'Media',
    image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg',
    description: 'Full-scale event production with livestreaming and professional audio'
  },
  {
    id: 2,
    title: 'Brand Documentary',
    category: 'Films',
    image: 'https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg',
    description: 'Cinematic storytelling for brand awareness campaign'
  },
  {
    id: 3,
    title: 'Wedding Photography',
    category: 'Pictures',
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
    description: 'Elegant wedding photography capturing precious moments'
  },
  {
    id: 4,
    title: 'E-commerce Website',
    category: 'Digital',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg',
    description: 'Modern e-commerce platform with SEO optimization'
  },
  {
    id: 5,
    title: 'Music Video Production',
    category: 'Films',
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg',
    description: 'High-energy music video with creative cinematography'
  },
  {
    id: 6,
    title: 'Product Photography',
    category: 'Pictures',
    image: 'https://images.pexels.com/photos/3661188/pexels-photo-3661188.jpeg',
    description: 'Professional product photography for marketing campaigns'
  }
];

export const PortfolioCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3;

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerView >= portfolioItems.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, portfolioItems.length - itemsPerView) : prev - 1
    );
  };

  const visibleItems = portfolioItems.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore our recent projects and see how we bring creative visions to life
          </p>
        </motion.div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {visibleItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl shadow-lg">
                  <div
                    className="h-64 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                    style={{ 
                      backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.4)), url(${item.image})` 
                    }}
                  >
                    <div className="absolute inset-0 flex items-end p-6">
                      <div className="text-white">
                        <span className="inline-block px-3 py-1 bg-purple-600 rounded-full text-sm font-medium mb-2">
                          {item.category}
                        </span>
                        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                        <p className="text-sm opacity-90">{item.description}</p>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <ExternalLink size={20} className="text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <button
              onClick={prevSlide}
              className="flex items-center justify-center w-12 h-12 bg-gray-100 hover:bg-purple-100 rounded-full transition-colors group"
            >
              <ChevronLeft size={24} className="text-gray-600 group-hover:text-purple-600" />
            </button>

            <Link
              to="/portfolio"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              View All Projects
            </Link>

            <button
              onClick={nextSlide}
              className="flex items-center justify-center w-12 h-12 bg-gray-100 hover:bg-purple-100 rounded-full transition-colors group"
            >
              <ChevronRight size={24} className="text-gray-600 group-hover:text-purple-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};