import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Adebayo Johnson',
    role: 'CEO, TechStart Nigeria',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
    content: 'DI Group transformed our brand presence with exceptional video production and digital marketing. Their attention to detail and creative vision exceeded our expectations.',
    rating: 5,
    service: 'Digital Marketing & Films'
  },
  {
    id: 2,
    name: 'Kemi Adeleke',
    role: 'Wedding Planner',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    content: 'The photography and videography services for our clients\' weddings have been outstanding. DI Pictures captures emotions beautifully and delivers stunning results every time.',
    rating: 5,
    service: 'Photography & Videography'
  },
  {
    id: 3,
    name: 'Ola Ogundimu',
    role: 'Music Producer',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg',
    content: 'Working with DI Media for our album production was incredible. The sound quality and professional approach made our project a huge success. Highly recommended!',
    rating: 5,
    service: 'Audio Production'
  },
  {
    id: 4,
    name: 'Sarah Williams',
    role: 'Brand Manager',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    content: 'DI Digital helped us launch our online presence with a beautiful website and effective social media strategy. Our engagement rates have tripled since working with them.',
    rating: 5,
    service: 'Web Development & Social Media'
  }
];

export const TestimonialsSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about our work.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="mb-8">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} size={24} className="text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-2xl md:text-3xl font-light leading-relaxed mb-8 text-gray-200">
                  "{testimonials[currentIndex].content}"
                </blockquote>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="relative mb-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-purple-500"
                  />
                </div>
                <h4 className="text-xl font-semibold mb-1">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-gray-400 mb-2">{testimonials[currentIndex].role}</p>
                <span className="text-sm text-purple-400 font-medium">
                  {testimonials[currentIndex].service}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between items-center mt-12">
            <button
              onClick={prevTestimonial}
              className="flex items-center justify-center w-12 h-12 bg-gray-800 hover:bg-purple-600 rounded-full transition-colors"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-purple-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="flex items-center justify-center w-12 h-12 bg-gray-800 hover:bg-purple-600 rounded-full transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};