import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonialsData } from '../../data/mockData';

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };
  
  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === 0 ? testimonialsData.length - 1 : prevIndex - 1
    );
  };

  return (
    <section id="témoignages" className="py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative">
        {/* Éléments décoratifs */}
        <motion.div 
          className="absolute top-20 -left-20 w-40 h-40 bg-blue-100 rounded-full opacity-70 blur-2xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-20 -right-20 w-60 h-60 bg-blue-100 rounded-full opacity-70 blur-2xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        />
      
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-blue-600 font-semibold mb-2">
            Ce que disent nos utilisateurs
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Témoignages de nos clients
          </h2>
          <p className="text-lg text-gray-600">
            Découvrez comment nos avatars IA transforment l'expérience de formation en ligne.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto px-4 md:px-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-xl p-6 md:p-10 relative z-10"
            >
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                <motion.div 
                  className="flex-shrink-0"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                >
                  <div className="relative">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
                      <img 
                        src={testimonialsData[activeIndex].avatar}
                        alt={testimonialsData[activeIndex].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <motion.div 
                      className="absolute -bottom-2 -right-2 bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md"
                      initial={{ rotate: -20, scale: 0 }}
                      animate={{ rotate: 0, scale: 1 }}
                      transition={{ delay: 0.5, type: "spring" }}
                    >
                      <span className="text-sm">💬</span>
                    </motion.div>
                  </div>
                </motion.div>
                
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row justify-between mb-4">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <h3 className="text-xl font-bold text-gray-900">
                        {testimonialsData[activeIndex].name}
                      </h3>
                      <p className="text-blue-600 font-medium">
                        {testimonialsData[activeIndex].role}, {testimonialsData[activeIndex].company}
                      </p>
                    </motion.div>
                    
                    <motion.div 
                      className="flex mt-2 md:mt-0"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </motion.div>
                  </div>

                  <motion.div 
                    className="relative"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <svg className="text-gray-300 w-8 h-8 absolute -top-4 -left-4 opacity-50" fill="currentColor" viewBox="0 0 32 32">
                      <path d="M10 8c-2.2 0-4 1.8-4 4v6c0 2.2 1.8 4 4 4h1c0.6 0 1-0.4 1-1v-10c0-0.6-0.4-1-1-1h-0.5c0-1.4 1.1-2.5 2.5-2.5v-1c-1.4 0-2.5 0.6-3.3 1.5-0.4-0.4-0.9-0.8-1.5-1zM19 8c-2.2 0-4 1.8-4 4v6c0 2.2 1.8 4 4 4h1c0.6 0 1-0.4 1-1v-10c0-0.6-0.4-1-1-1h-0.5c0-1.4 1.1-2.5 2.5-2.5v-1c-1.4 0-2.5 0.6-3.3 1.5-0.4-0.4-0.9-0.8-1.5-1z" />
                    </svg>
                    <motion.p 
                      className="text-gray-700 text-lg md:text-xl leading-relaxed pl-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      {testimonialsData[activeIndex].text}
                    </motion.p>
                  </motion.div>
                </div>
              </div>
              
              {/* Indicateur de navigation */}
              <div className="flex justify-center mt-8">
                {testimonialsData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`mx-1 w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      index === activeIndex ? 'bg-blue-600 w-6' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Boutons de navigation */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between items-center px-2 md:px-0 z-20 pointer-events-none">
            <motion.button 
              onClick={prevTestimonial}
              className="bg-white shadow-lg w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-blue-600 pointer-events-auto transform -translate-x-1/2 hover:bg-gray-50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button 
              onClick={nextTestimonial}
              className="bg-white shadow-lg w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-blue-600 pointer-events-auto transform translate-x-1/2 hover:bg-gray-50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Section de confiance des marques */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-gray-500 font-medium mb-8">Ils font confiance à notre technologie d'avatar IA</p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
            {['EduTech', 'FormaPro', 'LearnWise', 'E-Campus', 'DigiSkill', 'TrainingPro'].map((brand, index) => (
              <motion.div 
                key={index}
                className="text-gray-400 font-bold text-xl md:text-2xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.05, color: '#3b82f6' }}
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
