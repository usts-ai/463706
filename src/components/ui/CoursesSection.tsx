import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { courseData } from '../../data/mockData';

const CoursesSection: React.FC = () => {
  const [hoveredCourse, setHoveredCourse] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };

  return (
    <section id="cours" className="py-20 bg-gradient-to-br from-white to-blue-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-blue-600 font-semibold mb-2">
            Modules de formation
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Formations interactives avec notre avatar IA
          </h2>
          <p className="text-lg text-gray-600">
            Des modules éducatifs personnalisés, conçus pour un apprentissage efficace et engageant.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {courseData.map((course) => (
            <motion.div 
              key={course.id}
              variants={itemVariants}
              className="relative rounded-xl overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-300 group h-full"
              onMouseEnter={() => setHoveredCourse(course.id)}
              onMouseLeave={() => setHoveredCourse(null)}
              whileHover={{ y: -8 }}
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={course.thumbnail} 
                  alt={course.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
                
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex justify-between items-center">
                    <span className="bg-blue-600 text-white text-xs font-medium py-1 px-2 rounded">
                      {course.level}
                    </span>
                    <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-medium py-1 px-2 rounded flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {course.duration}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {course.description}
                </p>
                
                <div className="flex justify-between items-center">
                  <motion.button 
                    className="text-blue-600 font-medium flex items-center group-hover:text-blue-700"
                    whileHover={{ x: 3 }}
                  >
                    En savoir plus
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1 transform transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </motion.button>
                  
                  <AnimatePresence>
                    {hoveredCourse === course.id && (
                      <motion.div 
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="flex space-x-1"
                      >
                        {[...Array(5)].map((_, index) => (
                          <motion.svg 
                            key={index} 
                            xmlns="http://www.w3.org/2000/svg" 
                            className="h-4 w-4 text-yellow-400" 
                            fill="currentColor" 
                            viewBox="0 0 24 24"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                          </motion.svg>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              
              {/* Indicateur visuel d'avatar IA */}
              <motion.div 
                className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm shadow-md rounded-full p-1.5 opacity-90 group-hover:opacity-100"
                whileHover={{ scale: 1.1, rotate: [0, -5, 5, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-lg" role="img" aria-label="IA Avatar">🧠</span>
              </motion.div>
              
              {/* Effet décoratif */}
              <div className="absolute -bottom-2 left-0 right-0 h-2 bg-gradient-to-r from-blue-400 to-blue-600 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.button 
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Découvrir tous nos modules</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.button>
        </motion.div>
        
        {/* Indicateur de statistiques */}
        <motion.div 
          className="mt-20 bg-blue-900 rounded-2xl overflow-hidden relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {/* Éléments décoratifs */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div 
              className="absolute -top-20 -left-20 w-60 h-60 bg-blue-700/30 rounded-full blur-md"
              animate={{ x: [0, 15, 0], y: [0, 10, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div 
              className="absolute -bottom-32 -right-20 w-80 h-80 bg-blue-600/20 rounded-full blur-md"
              animate={{ x: [0, -20, 0], y: [0, -15, 0] }}
              transition={{ duration: 10, repeat: Infinity, delay: 1 }}
            />
          </div>
          
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-blue-800/50">
            {[
              { value: '97%', label: 'Taux de satisfaction' },
              { value: '45%', label: "Amélioration de l'engagement" },
              { value: '+68%', label: 'Rétention des connaissances' },
              { value: '24/7', label: 'Disponibilité' }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                className="p-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
              >
                <motion.div
                  className="text-3xl md:text-4xl font-bold text-white mb-2"
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", damping: 6, stiffness: 100, delay: 0.2 + 0.1 * index }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-blue-200 text-sm md:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoursesSection;
