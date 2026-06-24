/**
 * Hero Section - Portfolio Landing
 */

import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { Trophy, Mic, Briefcase, Sparkles, ArrowRight, BrainCircuit } from 'lucide-react';
import { trackEvent } from '../../utils/analytics';
import './HeroSection.css';

export function HeroSection() {
  const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  return (
    <section id="hero" className="hero-section" ref={elementRef}>
      <div className="container">
        <div className={`hero-grid ${isVisible ? 'visible' : ''}`}>
          <div className="hero-content">
            <p className="hero-eyebrow">
              <Sparkles size={16} strokeWidth={2.2} />
              Developer + AI Builder from Guatemala
            </p>

            <h1 className="hero-title">
              Construyo software
              <span className="highlight"> que resuelve problemas reales</span>
            </h1>

            <p className="hero-subtitle">
              Full-Stack Engineer enfocado en producto, automatizaciones y agentes de IA con impacto medible.
            </p>

            <p className="hero-description">
              Estudiante de Ingenieria en Sistemas, campeon nacional en WorldSkills 2024 y speaker en comunidades tech.
              Mi stack favorito: React, FastAPI, PostgreSQL y arquitecturas para IA aplicada.
            </p>

            <div className="hero-badges">
              <span className="hero-badge">
                <Trophy size={18} strokeWidth={2} /> WorldSkills Champion
              </span>
              <span className="hero-badge">
                <Mic size={18} strokeWidth={2} /> DevFest Speaker
              </span>
              <span className="hero-badge">
                <Briefcase size={18} strokeWidth={2} /> Fintech Product Builder
              </span>
            </div>

            <div className="hero-cta">
              <a
                href="#projects"
                className="btn-primary"
                onClick={() => trackEvent('hero_cta_click', { cta: 'ver_casos' })}
              >
                Ver Casos
                <ArrowRight size={18} strokeWidth={2.5} />
              </a>
              <a
                href="#contact"
                className="btn-secondary"
                onClick={() => trackEvent('hero_cta_click', { cta: 'trabajemos_juntos' })}
              >
                Trabajemos Juntos
              </a>
            </div>
          </div>
          <aside className="hero-evidence" aria-label="Resultados y enfoque">
            <h2 className="hero-evidence-title">
              <BrainCircuit size={20} strokeWidth={2.2} />
              Lo que entrego
            </h2>

            <div className="hero-evidence-item">
              <p className="hero-evidence-label">Performance mindset</p>
              <p className="hero-evidence-value">Arquitecturas escalables y latencia optimizada</p>
            </div>
            <div className="hero-evidence-item">
              <p className="hero-evidence-label">Product thinking</p>
              <p className="hero-evidence-value">Soluciones disenadas para negocio, no solo demos</p>
            </div>
            <div className="hero-evidence-item">
              <p className="hero-evidence-label">AI in production</p>
              <p className="hero-evidence-value">RAG, automatizaciones y agentes listos para uso real</p>
            </div>

            <div className="hero-stats-row">
              <div>
                <span className="hero-stat-number">3+</span>
                <span className="hero-stat-label">Anios en codigo</span>
              </div>
              <div>
                <span className="hero-stat-number">10+</span>
                <span className="hero-stat-label">Proyectos</span>
              </div>
              <div>
                <span className="hero-stat-number">1</span>
                <span className="hero-stat-label">Titulo nacional</span>
              </div>
            </div>
          </aside>
        </div>

        <div className="hero-strip" aria-label="especialidades principales">
          <span>React + TypeScript</span>
          <span>FastAPI + Python</span>
          <span>AI Agents + RAG</span>
          <span>Automation + Integrations</span>
          <span>Product Mindset</span>
          <span>React + TypeScript</span>
        </div>
      </div>
      <div className="hero-background">
        <div className="gradient-blob blob-1"></div>
        <div className="gradient-blob blob-2"></div>
        <div className="gradient-blob blob-3"></div>
      </div>

      {/* Scroll Indicator */}
      <a href="#about" className="scroll-indicator" aria-label="Scroll to About section">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span className="scroll-text">Scroll</span>
      </a>
    </section>
  );
}
