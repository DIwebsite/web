import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Smartphone, Globe, Search, TrendingUp, Star, ChartBar as BarChart } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern technologies, responsive design, and optimized performance.',
    price: 'From ₦250,000'
  },
  {
    icon: Smartphone,
    title: 'Social Media Management',
    description: 'Complete social media strategy, content creation, community management, and performance analytics.',
    price: 'From ₦100,000/mo'
  },
  {
    icon: TrendingUp,
    title: 'Digital Advertising',
    description: 'Targeted advertising campaigns across Google, Facebook, Instagram, and other platforms with ROI tracking.',
    price: 'From ₦80,000+'
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Search engine optimization to improve your website ranking and drive organic traffic to your business.',
    price: 'From ₦120,000+'
  }
];

const testimonials = [
  {
    name: 'Fashion Brand Lagos',
    role: 'E-commerce Business',
    content: 'DI Digital transformed our online presence. Our website is beautiful, our social media engagement tripled, and our sales have increased by 200%.',
    rating: 5
  },
  {
    name: 'Restaurant Chain',
    role: 'Marketing Manager',
    content: 'The digital marketing strategy they created brought us 50% more customers. The ROI on our advertising spend has been incredible.',
    rating: 5
  }
];

const projects = [
  {
    title: 'E-commerce Platform',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg',
    description: 'Modern e-commerce website with payment integration',
    category: 'Web Development'
  },
  {
    title: 'Brand Social Strategy',
    image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg',
    description: 'Complete social media transformation and growth',
    category: 'Social Media'
  },
  {
    title: 'SEO Campaign Success',
    image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg',
    description: '300% increase in organic traffic and leads',
    category: 'SEO'
  }
];

export const DigitalPage: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-purple-700 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mr-4">
                  <Smartphone size={32} />
                </div>
                <h1 className="text-4xl md:text-6xl font-bold">DI Digital</h1>
              </div>
              
              <p className="text-xl md:text-2xl font-light opacity-90 mb-8 leading-relaxed">
                Complete digital marketing solutions that drive growth, increase visibility, 
                and deliver measurable results for your business in the digital age.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/booking"
                  className="bg-white text-purple-700 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg text-center"
                >
                  Get Started
                </Link>
                <Link
                  to="/rate-card"
                  className="border-2 border-white hover:bg-white hover:text-purple-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  View Packages
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg"
                  alt="Digital Marketing Services"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-transparent rounded-2xl"></div>
                
                {/* Floating Stats */}
                <div className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg">
                  <div className="text-purple-600 font-bold text-2xl">200%</div>
                  <div className="text-gray-600 text-sm">Growth Rate</div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg">
                  <div className="text-purple-600 font-bold text-2xl">50+</div>
                  <div className="text-gray-600 text-sm">Happy Clients</div>
                </div>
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
              Digital Marketing Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive digital solutions to grow your online presence and drive results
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
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                    <service.icon size={24} className="text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <div className="text-purple-600 font-semibold">{service.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Strategy Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Digital Strategy Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A data-driven approach to digital marketing success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { 
                step: '01', 
                title: 'Analysis & Research', 
                description: 'We analyze your business, competitors, and target audience to create the perfect strategy.',
                icon: BarChart
              },
              { 
                step: '02', 
                title: 'Strategy Development', 
                description: 'Custom digital marketing strategy tailored to your goals and budget.',
                icon: TrendingUp
              },
              { 
                step: '03', 
                title: 'Implementation', 
                description: 'Execute campaigns across multiple channels with consistent monitoring.',
                icon: Globe
              },
              { 
                step: '04', 
                title: 'Optimization', 
                description: 'Continuous optimization based on data and performance metrics.',
                icon: Search
              }
            ].map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center bg-white p-8 rounded-xl shadow-lg"
              >
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <phase.icon size={24} className="text-purple-600" />
                </div>
                <div className="text-2xl font-bold text-purple-600 mb-4">{phase.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{phase.title}</h3>
                <p className="text-gray-600 leading-relaxed">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Results That Speak
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Our digital marketing campaigns deliver measurable results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500%', label: 'Average ROI Increase', icon: '📈' },
              { number: '200K+', label: 'Leads Generated', icon: '🎯' },
              { number: '50+', label: 'Successful Campaigns', icon: '🚀' },
              { number: '95%', label: 'Client Retention Rate', icon: '❤️' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold mb-2 text-yellow-300">{stat.number}</div>
                <div className="text-white/80">{stat.label}</div>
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
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real results from our digital marketing campaigns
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
                      <span className="inline-block px-3 py-1 bg-purple-600 rounded-full text-sm font-medium mb-2">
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
              Client Success Stories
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
      <section className="py-20 bg-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Grow Your Business Online?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Let's create a digital marketing strategy that drives real results for your business
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Start Your Campaign
              </Link>
              <Link
                to="/rate-card"
                className="border-2 border-white hover:bg-white hover:text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};