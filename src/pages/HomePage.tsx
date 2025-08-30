import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/ui/HeroSection';
import FeaturesSection from '../components/ui/FeaturesSection';
import CoursesSection from '../components/ui/CoursesSection';
import TestimonialsSection from '../components/ui/TestimonialsSection';
import FaqSection from '../components/ui/FaqSection';
import ContactSection from '../components/ui/ContactSection';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <CoursesSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
