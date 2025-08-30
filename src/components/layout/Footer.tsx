import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  };

  return (
    <footer className="bg-gradient-to-r from-blue-900 to-purple-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Colonne 1: À propos */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <div className="flex items-center mb-4">
              <span className="text-3xl mr-2">🧠</span>
              <span className="font-bold text-2xl text-white">AvatarIA</span>
            </div>
            <p className="text-gray-300 mb-4">
              Notre technologie d'avatar IA révolutionne l'apprentissage en ligne en proposant une expérience interactive et personnalisée pour tous les apprenants.
            </p>
            <div className="flex space-x-4 mt-6">
              {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                <motion.a
                  key={social}
                  href={`#${social}`}
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors duration-300"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="text-xl">
                    {social === 'facebook' && '📘'}
                    {social === 'twitter' && '📗'}
                    {social === 'linkedin' && '📔'}
                    {social === 'instagram' && '📸'}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Colonne 2: Liens rapides */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-4 text-blue-300">Liens rapides</h3>
            <ul className="space-y-2">
              {['Accueil', 'À propos', 'Fonctionnalités', 'Témoignages', 'FAQ', 'Blog', 'Contact'].map((item) => (
                <motion.li key={item}
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <a href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center">
                    <span className="mr-2">→</span> {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Colonne 3: Contact */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-4 text-blue-300">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="mr-3 mt-1">📍</span>
                <span className="text-gray-300">123 Avenue de l'Innovation, 75001 Paris, France</span>
              </li>
              <li className="flex items-center">
                <span className="mr-3">📞</span>
                <span className="text-gray-300">+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center">
                <span className="mr-3">✉️</span>
                <span className="text-gray-300">contact@avataria.fr</span>
              </li>
            </ul>
            <motion.button
              className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-full transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Nous contacter
            </motion.button>
          </motion.div>
        </motion.div>
        
        {/* Séparateur */}
        <motion.div 
          className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} AvatarIA. Tous droits réservés.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Confidentialité', 'Conditions générales', 'Cookies', 'Accessibilité'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-400 hover:text-white text-sm transition-colors duration-300"
                whileHover={{ color: '#ffffff' }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
