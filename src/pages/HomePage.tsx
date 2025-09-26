import React from 'react';
import { HeroSlider } from '../components/home/HeroSlider';
import { ServicesSection } from '../components/home/ServicesSection';
import { PortfolioCarousel } from '../components/home/PortfolioCarousel';
import { TrainingHighlight } from '../components/home/TrainingHighlight';
import { TestimonialsSlider } from '../components/home/TestimonialsSlider';
import { FinalCTA } from '../components/home/FinalCTA';

export const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSlider />
      <ServicesSection />
      <PortfolioCarousel />
      <TrainingHighlight />
      <TestimonialsSlider />
      <FinalCTA />
    </div>
  );
};