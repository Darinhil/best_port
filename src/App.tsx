import { useCallback, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { CustomCursor } from './components/CustomCursor';
import { FaqSection } from './components/FaqSection';
import { HeroToProjectsShowcase } from './components/HeroToProjectsShowcase';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ServicesToolboxSection } from './components/ServicesToolboxSection';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#2B2B2B]">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#171717]"
      />
      <Preloader onComplete={handlePreloaderComplete} />
      <CustomCursor />
      <Navbar />
      <main>
        <HeroToProjectsShowcase ready={preloaderDone} />
        <ServicesToolboxSection />
        <AboutSection />
        <FaqSection />
      </main>
      <ContactFooterSection />
    </div>
  );
}
