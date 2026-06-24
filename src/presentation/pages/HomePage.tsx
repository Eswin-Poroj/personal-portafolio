/**
 * Home Page - One Page Layout
 * Main portfolio page with all sections
 */

import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { AwardsSection } from '../components/sections/AwardsSection';
import { CommunitySection } from '../components/sections/CommunitySection';
import { ContactSection } from '../components/sections/ContactSection';
import { usePageMeta } from '../hooks/usePageMeta';

export default function HomePage() {
  usePageMeta({
    title: 'Eswin Poroj | Full-Stack Developer + AI Builder',
    description:
      'Portafolio profesional con proyectos reales en React, FastAPI, automatizaciones y agentes de IA orientados a negocio.',
  });

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <AwardsSection />
      <CommunitySection />
      <ContactSection />
    </>
  );
}
