import React from 'react';
import { motion } from 'framer-motion';
import { featuresData } from '../../data/mockData';

const FeaturesSection: React.FC = () => {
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
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };

  return (
    <section id="fonctionnalités" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-blue-600 font-semibold mb-2">
            Fonctionnalités innovantes
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Des avatars IA ultra réalistes pour transformer votre formation
          </h2>
          <p className="text-lg text-gray-600">
            Notre technologie combine l'intelligence artificielle et l'humain digital pour créer une expérience d'apprentissage immersive et personnalisée.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {featuresData.map((feature, index) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{ y: -10, transition: { type: "spring", stiffness: 300 } }}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl p-6 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Élément décoratif */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              
              <div className="mb-4 text-4xl relative">
                <motion.span 
                  className="bg-blue-50 text-blue-600 inline-block p-3 rounded-lg"
                  whileHover={{ rotate: [0, -5, 5, -5, 5, 0], transition: { duration: 0.5 } }}
                >
                  {feature.icon}
                </motion.span>
                <motion.div 
                  className="absolute top-0 left-0 w-full h-full bg-blue-600/10 rounded-lg scale-0 group-hover:scale-[2.5] opacity-0 group-hover:opacity-100 transition-all duration-700"
                  style={{ transformOrigin: 'center' }}
                />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
              
              <motion.div 
                className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-50 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bannière CTA */}
        <motion.div 
          className="mt-16 relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 shadow-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {/* Éléments décoratifs */}
          <motion.div 
            className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute -left-10 -bottom-10 w-60 h-60 bg-white/10 rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
          
          <div className="relative z-10 p-8 md:p-10 flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0 text-center md:text-left md:max-w-xl">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Prêt à transformer votre expérience de formation ?
              </h3>
              <p className="text-blue-100 mb-0">
                Découvrez comment nos avatars IA peuvent rendre vos formations plus efficaces et engageantes.
              </p>
            </div>
            <motion.button 
              className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Réserver une démonstration
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
