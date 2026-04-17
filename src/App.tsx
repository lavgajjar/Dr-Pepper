import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import FlavorExperience from './components/FlavorExperience';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-drp-cream font-sans selection:bg-drp-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProducts />
        <FlavorExperience />
        <SocialProof />
      </main>
      <Footer />
    </div>
  );
}
