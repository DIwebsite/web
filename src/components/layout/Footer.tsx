import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Youtube, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const socialLinks = [
    { 
      icon: Instagram, 
      url: 'https://www.instagram.com/_damilareisrael/',
      label: 'Instagram' 
    },
    { 
      icon: Youtube, 
      url: 'https://www.youtube.com/@_damilareisrael',
      label: 'YouTube' 
    },
    { 
      icon: Linkedin, 
      url: 'https://www.linkedin.com/in/damilare-israel-6a1361278/',
      label: 'LinkedIn' 
    },
  ];

  const quickLinks = [
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Training', path: '/training' },
    { name: 'Rate Card', path: '/rate-card' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    { name: 'DI Media', path: '/services/media' },
    { name: 'DI Films', path: '/services/films' },
    { name: 'DI Pictures', path: '/services/pictures' },
    { name: 'DI Digital', path: '/services/digital' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">DI</span>
              </div>
              <span className="ml-3 text-2xl font-bold">Group</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Nigeria's trusted partner for multimedia and digital solutions. We create stories that inspire and deliver results.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-purple-600 transition-colors"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-semibold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone size={20} className="text-purple-400" />
                <span className="text-gray-300">+234 906 709 9832</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={20} className="text-purple-400" />
                <span className="text-gray-300">contact@damilareisrael.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-purple-400 mt-1" />
                <span className="text-gray-300">
                  5 Moshood Shittu Street<br />
                  Joyce B Road, Ibadan 200252<br />
                  Oyo, Nigeria
                </span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-medium mb-3">Newsletter</h4>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  className="px-6 py-2 bg-purple-600 text-white rounded-r-lg hover:bg-purple-700 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400"
        >
          <p>&copy; 2025 DI Group — Nigeria's trusted partner for multimedia and digital solutions.</p>
        </motion.div>
      </div>
    </footer>
  );
};