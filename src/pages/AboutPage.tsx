import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Linkedin, Award, Users, Target } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const socialLinks = [
    {
      icon: Instagram,
      url: 'https://www.instagram.com/_damilareisrael/',
      label: 'Instagram',
      color: 'hover:bg-pink-500'
    },
    {
      icon: Youtube,
      url: 'https://www.youtube.com/@_damilareisrael',
      label: 'YouTube',
      color: 'hover:bg-red-500'
    },
    {
      icon: Linkedin,
      url: 'https://www.linkedin.com/in/damilare-israel-6a1361278/',
      label: 'LinkedIn',
      color: 'hover:bg-blue-600'
    }
  ];

  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in every project, ensuring the highest quality results that exceed expectations.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work closely with our clients, fostering collaborative relationships to bring their visions to life.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'We embrace cutting-edge technology and creative approaches to deliver innovative multimedia solutions.'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Meet Damilare Israel
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Founder and Creative Director of DI Group, Nigeria's trusted partner for 
                multimedia and digital solutions.
              </p>
              
              <div className="flex space-x-4 mb-8">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className={`w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-md hover:text-white transition-all duration-300 ${social.color}`}
                  >
                    <social.icon size={24} />
                  </motion.a>
                ))}
              </div>

              <Link
                to="/booking"
                className="inline-flex items-center bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Book a Consultation
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg"
                  alt="Damilare Israel"
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-transparent rounded-2xl"></div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-purple-200 rounded-full opacity-60"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-200 rounded-full opacity-60"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Story
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-6"
          >
            <p>
              Founded by Damilare Israel, DI Group emerged from a passion for storytelling and a vision to transform how businesses communicate through multimedia. What started as a solo venture has evolved into Nigeria's trusted partner for comprehensive multimedia and digital solutions.
            </p>
            
            <p>
              With over five years of experience in the industry, Damilare recognized the need for a holistic approach to multimedia production and digital marketing. This insight led to the creation of DI Group – a company that seamlessly integrates media production, filmmaking, photography, and digital marketing services under one roof.
            </p>
            
            <p>
              Our journey began with a simple belief: every brand has a unique story worth telling. Whether it's capturing the emotion of a wedding day, producing a compelling corporate documentary, managing a brand's digital presence, or livestreaming a major event, we approach each project with the same level of dedication and creative excellence.
            </p>
            
            <p>
              Today, DI Group stands as a testament to the power of combining technical expertise with creative vision. We've had the privilege of working with diverse clients across Nigeria, from startups to established corporations, helping them connect with their audiences through powerful visual storytelling and strategic digital marketing.
            </p>
            
            <p>
              At DI Group, we don't just deliver services – we build lasting partnerships. Our commitment extends beyond project completion to ongoing support and growth. We believe in empowering our clients with the tools and knowledge they need to succeed in an increasingly digital world.
            </p>
            
            <p>
              As we continue to grow and evolve, our mission remains unchanged: to be Nigeria's most trusted partner for multimedia and digital solutions, helping brands tell their stories in ways that inspire, engage, and deliver measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do at DI Group
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-purple-100 group-hover:bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 transition-colors duration-300">
                  <value.icon size={32} className="text-purple-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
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
              Ready to Work Together?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss how we can help bring your vision to life with our multimedia expertise.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Schedule a Meeting
              </Link>
              <Link
                to="/portfolio"
                className="border-2 border-white hover:bg-white hover:text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};