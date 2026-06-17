import { useState } from 'react';
import ParticleBackground from '../components/ParticleBackground';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import EcosystemSection from '../components/EcosystemSection';
import CaseStudySection from '../components/CaseStudySection';
import ContactSection from '../components/ContactSection';
import TeamSection from '../components/TeamSection';
import ChatWidget from '../components/ChatWidget';
import Footer from '../components/Footer';
import TerminalMode from '../components/TerminalMode';

export default function Home() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#1A1F2E] text-foreground overflow-x-hidden">
      <ParticleBackground />
      <Navbar onTerminalOpen={() => setTerminalOpen(true)} />
      <HeroSection onTerminalOpen={() => setTerminalOpen(true)} />
      <EcosystemSection />
      <CaseStudySection />
      <ContactSection />
      <TeamSection />
      <Footer onTerminalOpen={() => setTerminalOpen(true)} />
      <ChatWidget />
      <TerminalMode isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  );
}