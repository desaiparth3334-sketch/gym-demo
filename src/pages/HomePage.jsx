import React from 'react';
import PageTransition from '../components/layout/PageTransition';
import SEOHead from '../components/ui/SEOHead';
import HeroSection from '../components/home/HeroSection';
import StatsBar from '../components/home/StatsBar';
import ProgramsPreview from '../components/home/ProgramsPreview';
import WhyChooseUs from '../components/home/WhyChooseUs';
import TrainersPreview from '../components/home/TrainersPreview';
import MembershipPreview from '../components/home/MembershipPreview';
import TestimonialsSection from '../components/home/TestimonialsSection';
import GalleryPreview from '../components/home/GalleryPreview';
import FinalCTA from '../components/home/FinalCTA';
import { siteConfig } from '../config/siteConfig';

export default function HomePage() {
  return (
    <PageTransition>
      <SEOHead
        title="Build Your Strongest Self"
        description={siteConfig.seo.defaultDescription}
      />
      <HeroSection />
      <StatsBar />
      <ProgramsPreview />
      <WhyChooseUs />
      <TrainersPreview />
      <MembershipPreview />
      <TestimonialsSection />
      <GalleryPreview />
      <FinalCTA />
    </PageTransition>
  );
}
