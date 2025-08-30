import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Variants pour les animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.3,
        duration: 0.6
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

  const avatarVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 70,
        delay: 0.4
      }
    }
  };

  const floatingAnimation = {
    y: ['-5px', '5px', '-5px'],
    transition: {
      y: {
        repeat: Infinity,
        duration: 3,
        ease: "easeInOut"
      }
    }
  };

  const glowPulse = {
    boxShadow: [
      '0 0 30px 5px rgba(72, 109, 209, 0.5)',
      '0 0 40px 15px rgba(72, 109, 209, 0.6)',
      '0 0 30px 5px rgba(72, 109, 209, 0.5)'
    ],
    transition: {
      boxShadow: {
        repeat: Infinity,
        duration: 3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-blue-900 via-blue-800 to-indigo-900">
      {/* Éléments décoratifs en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-full h-full">
          {/* Cercles lumineux en arrière-plan */}
          <motion.div
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 7, repeat: Infinity, delay: 1 }}
          />
          
          {/* Grille futuriste */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent bg-[length:40px_40px] bg-grid-pattern" />
        </div>
      </div>
      
      {/* Contenu principal */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-32 pb-20 min-h-screen flex flex-col justify-center">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
        >
          {/* Texte à gauche */}
          <div className="text-center lg:text-left">
            <motion.div variants={itemVariants}>
              <span className="inline-block bg-gradient-to-r from-blue-400 to-blue-600 text-white text-sm font-semibold py-1 px-3 rounded-full mb-6">
                Révolutionnez vos formations en ligne
              </span>
            </motion.div>
            
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight"
              variants={itemVariants}
            >
              <span className="block">Donnez vie à votre</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                formation en ligne
              </span>
              <span className="block">avec un avatar IA réaliste</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-blue-100 mb-8 max-w-xl mx-auto lg:mx-0"
              variants={itemVariants}
            >
              Des avatars ultra réalistes alimentés par l'IA pour transformer vos modules e-learning en expériences interactives et personnalisées accessibles 24h/24.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-8"
              variants={itemVariants}
            >
              <motion.button 
                className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Demander une démo
              </motion.button>
              <motion.button 
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-3 px-8 rounded-full border border-white/30 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Découvrir nos solutions
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="flex flex-wrap justify-center lg:justify-start gap-4"
              variants={itemVariants}
            >
              {/* Statistiques animées */}
              {[
                { value: '97%', label: 'Taux de satisfaction' },
                { value: '+68%', label: 'Rétention des connaissances' },
                { value: '24/7', label: 'Disponibilité' }
              ].map((stat, index) => (
                <motion.div 
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-3 flex flex-col items-center"
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 10 }}
                >
                  <span className="text-blue-300 font-bold text-2xl">{stat.value}</span>
                  <span className="text-white/70 text-sm">{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          {/* Avatar à droite */}
          <motion.div 
            className="relative flex justify-center items-center"
            variants={avatarVariants}
            animate={[floatingAnimation, glowPulse]}
          >
            <div className="relative w-full max-w-md">
              {/* Cercle lumineux derrière l'avatar */}
              <motion.div 
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600/50 to-purple-600/50 blur-2xl"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.7, 0.5]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              
              {/* Image de l'avatar */}
              <motion.div
                className="relative z-10 rounded-2xl overflow-hidden bg-gradient-to-b from-transparent to-blue-900/80"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                  alt="Avatar IA réaliste pour formation en ligne" 
                  className="w-full h-auto rounded-2xl" 
                />
                
                {/* Interface de dialogue interactif simulé */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900/90 to-transparent p-4 backdrop-blur-sm">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-white text-sm font-medium">Assistant IA actif</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 mb-3 animate-pulse">
                    <p className="text-white text-sm">Comment puis-je vous aider avec votre formation aujourd'hui ?</p>
                  </div>
                  <div className="flex items-center rounded-full bg-white/10 backdrop-blur-sm px-4 py-2">
                    <input 
                      type="text"
                      placeholder="Posez votre question..."
                      className="bg-transparent text-white placeholder-white/50 flex-grow outline-none text-sm"
                      readOnly
                    />
                    <button className="ml-2 text-blue-300 hover:text-blue-100">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Particules technologiques autour de l'avatar */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute w-3 h-3 rounded-full bg-blue-400`}
                style={{
                  top: `${20 + i * 15}%`,
                  left: i % 2 === 0 ? '-5%' : '95%',
                }}
                animate={{
                  x: i % 2 === 0 ? [0, 10, 0] : [0, -10, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{ duration: 2 + i, repeat: Infinity }}
              />
            ))}
          </motion.div>
        </motion.div>
        
        {/* Indicateur de défilement */}
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <motion.div 
            className="flex flex-col items-center cursor-pointer"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            onClick={() => {
              window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
              });
            }}
          >
            <span className="text-blue-200 text-sm mb-2">Découvrir</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
