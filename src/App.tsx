import React, { useState } from 'react';
import { ActiveTab } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import TechCatalog from './components/TechCatalog';
import JournalLogs from './components/JournalLogs';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('work');

  // Unified click handler to shift to project listings
  const handleScrollToProjects = () => {
    const element = document.getElementById('projects-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Fallback if not currently visible
      setActiveTab('work');
      setTimeout(() => {
        document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  return (
    <div className="relative min-h-screen bg-background text-on-surface overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      {/* Laser line effect simulating CRT scanlines across the dark canvas */}
      <div className="scanline pointer-events-none" />

      {/* Navigation Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Structural Layout Segment */}
      <main className="pt-20 relative z-10 flex flex-col min-h-[calc(100vh-200px)]">
        
        {/* Dynamic Navigation Content router conditional wrapper */}
        {activeTab === 'work' && (
          <div className="animate-fade-in animate-duration-300">
            <Hero onViewProjects={handleScrollToProjects} setActiveTab={setActiveTab} />
            <ProjectGrid onContactClick={() => setActiveTab('contact')} />
          </div>
        )}

        {activeTab === 'tech' && (
          <div className="animate-fade-in animate-duration-300 py-4 md:py-8">
            <TechCatalog />
          </div>
        )}

        {activeTab === 'journal' && (
          <div className="animate-fade-in animate-duration-300 py-4 md:py-8">
            <JournalLogs />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="animate-fade-in animate-duration-300 py-4 md:py-8">
            <ContactForm />
          </div>
        )}

      </main>

      {/* Footer copyright and links */}
      <Footer />
    </div>
  );
}
