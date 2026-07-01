import { useMemo, useState } from 'react';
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
import SeoDiscoverySection from '../components/SeoDiscoverySection';
import usePageSeo from '@/hooks/usePageSeo';
import { homeSeo } from '@/content/seoPages';
import { homeSchema } from '@/lib/seoSchema';

export default function Home() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const schema = useMemo(() => homeSchema(), []);
  usePageSeo({
    ...homeSeo,
    path: '/',
    schema,
  });

  return (
    <div className="relative min-h-screen bg-[#1A1F2E] text-foreground overflow-x-hidden">
      <ParticleBackground />
      <Navbar onTerminalOpen={() => setTerminalOpen(true)} />
      <HeroSection onTerminalOpen={() => setTerminalOpen(true)} />
      <SeoDiscoverySection />
      <EcosystemSection />
      <CaseStudySection />
      <ContactSection />
      <TeamSection />
      <Footer />
      <ChatWidget />
      <TerminalMode isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  );
}
