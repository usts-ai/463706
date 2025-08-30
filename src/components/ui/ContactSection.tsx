import React from 'react';
import { motion } from 'framer-motion';

const ContactSection: React.FC = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-900 to-indigo-900 text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative">
        {/* Éléments décoratifs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div 
            className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          />
        </div>
        
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-blue-300 font-semibold mb-2">
            Restons en contact
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à transformer votre formation en ligne ?
          </h2>
          <p className="text-lg text-blue-100">
            Contactez-nous pour découvrir comment notre technologie d'avatar IA peut s'adapter à vos besoins spécifiques.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Informations de contact */}
            <motion.div 
              className="lg:col-span-2 bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-lg"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.h3 
                className="text-2xl font-bold mb-6 text-white"
                variants={itemVariants}
              >
                Nos coordonnées
              </motion.h3>
              
              <motion.div className="space-y-6" variants={containerVariants}>
                {[
                  {
                    icon: '📍',
                    title: 'Adresse',
                    details: ['123 Avenue de l\'Innovation', '75001 Paris, France']
                  },
                  {
                    icon: '📞',
                    title: 'Téléphone',
                    details: ['+33 1 23 45 67 89', 'Lun-Ven, 9h-18h']
                  },
                  {
                    icon: '✉️',
                    title: 'Email',
                    details: ['contact@avataria.fr', 'support@avataria.fr']
                  }
                ].map((item, index) => (
                  <motion.div key={index} className="flex" variants={itemVariants}>
                    <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-xl mr-4">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-white mb-1">{item.title}</h4>
                      {item.details.map((detail, i) => (
                        <p key={i} className="text-blue-100">{detail}</p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
              
              <motion.div 
                className="mt-8 pt-8 border-t border-white/20"
                variants={itemVariants}
              >
                <h4 className="font-semibold text-lg text-white mb-4">Suivez-nous</h4>
                <div className="flex space-x-3">
                  {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                    <motion.a
                      key={social}
                      href={`#${social}`}
                      className="bg-white/20 hover:bg-white/30 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <span className="text-lg">
                        {social === 'facebook' && '📘'}
                        {social === 'twitter' && '📗'}
                        {social === 'linkedin' && '📔'}
                        {social === 'instagram' && '📸'}
                      </span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
            
            {/* Formulaire de contact */}
            <motion.div 
              className="lg:col-span-3 bg-white rounded-2xl p-8 shadow-xl"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Envoyez-nous un message</h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div 
                    className="relative"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <input
                      type="text"
                      placeholder="Prénom"
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-600 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                  </motion.div>
                  
                  <motion.div 
                    className="relative"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <input
                      type="text"
                      placeholder="Nom"
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </motion.div>
                </div>
                
                <motion.div 
                  className="relative"
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    required
                  />
                </motion.div>
                
                <motion.div 
                  className="relative"
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <input
                    type="text"
                    placeholder="Entreprise / Organisation"
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  />
                </motion.div>
                
                <motion.div 
                  className="relative"
                  whileHover={{ scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <textarea
                    placeholder="Votre message"
                    rows={4}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    required
                  />
                </motion.div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="consent"
                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    required
                  />
                  <label htmlFor="consent" className="ml-2 block text-sm text-gray-700">
                    J'accepte que mes données soient traitées conformément à la politique de confidentialité.
                  </label>
                </div>
                
                <motion.button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Envoyer le message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
        
        {/* Carte interactive (simulée) */}
        <motion.div 
          className="mt-16 rounded-2xl overflow-hidden shadow-xl h-80 md:h-96 relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
            alt="Carte de localisation"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-0 left-0 right-0 bottom-0 bg-blue-900/30" />
          
          {/* Marqueur de position animé */}
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            initial={{ y: -20 }}
            animate={{ y: [-20, 0, -20] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <motion.div
                className="absolute inset-0 bg-blue-500/50 rounded-full"
                animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
          
          {/* Étiquette */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm py-2 px-4 rounded-lg shadow-lg">
            <p className="font-semibold text-gray-900">AvatarIA - Siège social</p>
            <p className="text-sm text-gray-600">123 Avenue de l'Innovation, Paris</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
