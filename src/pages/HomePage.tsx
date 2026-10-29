import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ArrowRight,
  Globe,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { personalInfo } from '../data/personal';
import { projects } from '../data/projects';
import { specializations } from '../data/credentials';
import { CertificateHoverCard } from '../components/CertificateHoverCard';
import { HeroProfileCard } from '../components/HeroProfileCard';

interface HomePageProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  // Only the top 2 featured projects for the concise home page
  const featuredProjects = projects.filter((p) => p.isFeatured).slice(0, 2);

  // Exactly 3 featured certificates for Homepage preview
  const homeFeaturedCertIds = ['spec-flutter', 'spec-mcp-agent-env', 'spec-agent-sdlc'];
  const previewSpecializations = homeFeaturedCertIds
    .map((id) => specializations.find((s) => s.id === id))
    .filter((s): s is (typeof specializations)[0] => Boolean(s));

  // Hero Scroll-linked Parallax & Movement Animations
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    restDelta: 0.001,
  });

  const [isMobileScreen, setIsMobileScreen] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 900
  );

  useEffect(() => {
    const handleResize = () => setIsMobileScreen(window.innerWidth < 900);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const heroLeftY = useTransform(smoothProgress, [0, 1], [0, isMobileScreen ? 0 : 75]);
  const heroRightY = useTransform(smoothProgress, [0, 1], [0, isMobileScreen ? 0 : 125]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.2]);
  const heroScale = useTransform(smoothProgress, [0, 1], [1, 0.96]);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="page-home"
      style={{ display: 'flex', flexDirection: 'column', gap: '88px' }}
    >
      {/* ─── 1. HERO SECTION WITH SCROLL REVEAL & TELEMETRY SCULPTURE ─── */}
      <section
        ref={heroRef}
        className="section home-hero-section"
        style={{ paddingTop: '48px', paddingBottom: '24px', position: 'relative' }}
        aria-label="Hero"
      >
        <div className="container">
          <div className="home-hero-grid">
            {/* Left Content (Scroll-linked Parallax Plane 1) */}
            <motion.div
              variants={itemVariants}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                y: heroLeftY,
                opacity: heroOpacity,
                scale: heroScale,
              }}
            >
              {/* Telemetry Status Pill */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'rgba(13, 18, 30, 0.85)',
                  border: '1px solid rgba(111, 182, 255, 0.24)',
                  boxShadow: '0 0 20px rgba(111, 182, 255, 0.15)',
                  padding: '6px 18px',
                  borderRadius: '9999px',
                  width: 'fit-content',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    boxShadow: '0 0 10px rgba(16, 185, 129, 0.8)',
                  }}
                />
                <span
                  style={{
                    fontSize: 'var(--text-xs)',
                    fontWeight: 700,
                    color: 'var(--accent-cyan)',
                    fontFamily: 'var(--font-mono)',
                    letterSpacing: '0.08em',
                  }}
                >
                  SYS // ACTIVE · SYSTEMS & COMMERCE ARCHITECT
                </span>
              </div>

              {/* Headline */}
              <div>
                <h1
                  style={{
                    fontSize: 'clamp(2.3rem, 4.6vw, 3.8rem)',
                    fontWeight: 700,
                    fontFamily: 'var(--font-heading)',
                    letterSpacing: '0.04em',
                    lineHeight: 1.15,
                    color: 'var(--text-primary)',
                    marginBottom: '16px',
                    textTransform: 'uppercase',
                  }}
                >
                  {personalInfo.name}
                  <span
                    style={{
                      display: 'block',
                      color: 'var(--accent-cyan)',
                      fontSize: 'clamp(1.2rem, 2.2vw, 1.85rem)',
                      fontWeight: 600,
                      marginTop: '10px',
                      letterSpacing: '0.02em',
                      textTransform: 'none',
                    }}
                  >
                    Distributed Commerce, Agentic Protocols & Mobile Systems
                  </span>
                </h1>

                <p
                  style={{
                    fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.72,
                    maxWidth: '680px',
                    fontWeight: 400,
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  I architect resilient digital infrastructure: coordinating multi-application logistics ecosystems,
                  deterministic Model Context Protocol (MCP) tool execution harnesses, and high-performance e-commerce platforms.
                </p>
              </div>

              {/* CTAs */}
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={() => onNavigate('/projects', 'projects')}
                  className="btn btn-primary btn-lg"
                >
                  Explore Systems <ArrowRight size={16} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/certifications', 'certifications')}
                  className="btn btn-secondary btn-lg"
                >
                  <ShieldCheck size={16} color="#6fb6ff" aria-hidden="true" /> 11 Verified Credentials
                </button>

                <a
                  href="https://cloudpower.store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-md"
                >
                  <Globe size={14} aria-hidden="true" /> cloudpower.store <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Right: Interactive Telemetry Hero Sculpture */}
            <motion.div
              variants={itemVariants}
              style={{
                position: 'relative',
                y: heroRightY,
                opacity: heroOpacity,
                display: 'flex',
                justifyContent: 'center',
                width: '100%',
              }}
            >
              <HeroProfileCard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── 2. CONCISE ABOUT PREVIEW (SELENE Deep Glass Console) ─── */}
      <section className="section" style={{ padding: '0 0' }} aria-label="About Preview">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              borderRadius: 'var(--radius-card-lg)',
              background: 'rgba(13, 18, 30, 0.78)',
              border: '1px solid rgba(111, 182, 255, 0.18)',
              boxShadow: '0 16px 48px rgba(0, 0, 0, 0.6), 0 0 24px rgba(111, 182, 255, 0.1)',
              padding: 'clamp(28px, 5vw, 44px)',
              display: 'grid',
              gridTemplateColumns: '1.2fr 0.9fr',
              gap: '36px',
              alignItems: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Corner Bracket */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '16px',
                right: '20px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: 'rgba(111, 182, 255, 0.4)',
                letterSpacing: '0.1em',
              }}
            >
              [ PHILOSOPHY // 01 ]
            </span>

            <div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--accent-cyan)',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                About the Architect
              </span>
              <h2
                style={{
                  fontSize: 'clamp(1.5rem, 2.4vw, 2.1rem)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginTop: '10px',
                  marginBottom: '16px',
                  lineHeight: 1.25,
                  letterSpacing: '0.03em',
                }}
              >
                Engineering with Formal Invariants & Clean Separation of Concerns
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.72, fontSize: 'var(--text-base)', margin: '0 0 24px' }}>
                I specialize in translating complex commercial requirements into decoupled, highly observable systems.
                From architecting offline-first mobile synchronization in Flutter to implementing Model Context Protocol (MCP)
                execution guardrails and blazing fast React storefronts, my work is built to be deterministic, observable, and production-ready.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('/about', 'about')}
                  className="btn btn-secondary btn-md"
                >
                  Read Full Philosophy & System Journey <ChevronRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Quick Principles Column (Debossed Sensor Well) */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                background: '#070a11',
                border: '1px solid rgba(111, 182, 255, 0.14)',
                borderRadius: 'var(--radius-card-sm)',
                padding: '24px',
                boxShadow: 'inset 0 2px 6px rgba(0, 0, 0, 0.6)',
              }}
            >
              {[
                { title: 'Zero State Fragmentation', desc: 'Single source of truth via event-driven synchronization' },
                { title: 'Deterministic Tool Sandboxing', desc: 'Strict token budgets and policy guardrails for AI agents' },
                { title: 'Sub-Second Responsiveness', desc: 'No bloated bundles or unnecessary runtime indirection' },
              ].map((item) => (
                <div key={item.title} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={16} color="#6fb6ff" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}>{item.title}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 3. CURATED FEATURED PROJECTS PREVIEW (Mission-Log Style) ─── */}
      <section className="section" style={{ padding: '0 0' }} aria-label="Featured Projects Preview">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '36px', flexWrap: 'wrap', gap: '20px' }}
          >
            <div style={{ maxWidth: '680px' }}>
              <span className="section-kicker">
                [ SYS // SPOTLIGHT ]
              </span>
              <h2
                style={{
                  fontSize: 'clamp(1.7rem, 3vw, 2.4rem)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginTop: '8px',
                  letterSpacing: '0.03em',
                }}
              >
                Featured Engineering Architectures
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/projects', 'projects')}
              className="btn btn-secondary btn-md"
            >
              View All {projects.length} Projects <ArrowRight size={14} aria-hidden="true" />
            </button>
          </motion.div>

          <div className="home-projects-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '28px' }}>
            {featuredProjects.map((proj, idx) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  borderRadius: 'var(--radius-card)',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  position: 'relative',
                  background: 'rgba(13, 18, 30, 0.78)',
                  border: '1px solid rgba(111, 182, 255, 0.18)',
                  boxShadow: '0 12px 36px rgba(0, 0, 0, 0.6), 0 0 20px rgba(111, 182, 255, 0.08)',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--text-xs)',
                        color: 'var(--accent-cyan)',
                        background: 'rgba(111, 182, 255, 0.1)',
                        border: '1px solid rgba(111, 182, 255, 0.28)',
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-pill)',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {proj.category}
                    </span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      {proj.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3, letterSpacing: '0.02em' }}>
                    {proj.title}
                  </h3>

                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    {proj.subtitle}
                  </p>

                  {/* Live Link Buttons */}
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', paddingTop: '4px' }}>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <Globe size={13} aria-hidden="true" /> Live Store <ExternalLink size={11} aria-hidden="true" />
                      </a>
                    )}

                    {proj.secondaryUrl && (
                      <a
                        href={proj.secondaryUrl.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        Documentation <ExternalLink size={11} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {/* Architecture Highlights (Debossed Sensor Well) */}
                  <div
                    style={{
                      background: '#070a11',
                      border: '1px solid rgba(111, 182, 255, 0.14)',
                      borderRadius: 'var(--radius-card-sm)',
                      padding: '18px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      marginTop: '6px',
                      boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    <span style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', fontWeight: 700, letterSpacing: '0.06em' }}>
                      KEY SYSTEM HIGHLIGHTS
                    </span>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', margin: 0, padding: 0 }}>
                      {proj.keyFeatures.slice(0, 3).map((feat, i) => (
                        <li key={i} style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', display: 'flex', gap: '8px' }}>
                          <span style={{ color: 'var(--accent-cyan)' }} aria-hidden="true">•</span> {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingTop: '4px' }}>
                    {proj.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        style={{
                          background: 'rgba(111, 182, 255, 0.06)',
                          border: '1px solid rgba(111, 182, 255, 0.18)',
                          color: 'var(--text-secondary)',
                          fontSize: 'var(--text-xs)',
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-pill)',
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. CORE TECH STACK OVERVIEW ─── */}
      <section className="section" style={{ padding: '0 0' }} aria-label="Core Tech Stack">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              borderRadius: 'var(--radius-card-lg)',
              padding: '38px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              position: 'relative',
              background: 'rgba(13, 18, 30, 0.78)',
              border: '1px solid rgba(111, 182, 255, 0.18)',
              boxShadow: '0 16px 48px rgba(0, 0, 0, 0.6), 0 0 20px rgba(111, 182, 255, 0.08)',
            }}
          >
            <div>
              <span className="section-kicker">
                [ SYS // CAPABILITIES ]
              </span>
              <h2 style={{ fontSize: '1.85rem', fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text-primary)', marginTop: '8px', letterSpacing: '0.03em' }}>
                Production Stacks & Architectural Protocols
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '18px' }}>
              {[
                { title: 'Mobile Client Engineering', stack: ['Flutter', 'Dart', 'BLoC Pattern', 'SQLite Cache', 'Background Geolocator'] },
                { title: 'Web & Distributed Commerce', stack: ['React 19', 'TypeScript', 'Vite', 'RESTful Endpoints', 'WebSocket Sync'] },
                { title: 'Agent Runtimes & MCP', stack: ['Model Context Protocol', 'JSON-RPC 2.0', 'Python Sandboxes', 'Token Budgets'] },
                { title: 'Data & Telemetry', stack: ['Power BI Analytics', 'DAX Pipelines', 'PostgreSQL Multi-Tenant', 'Redis Pub/Sub'] },
              ].map((domain) => (
                <div
                  key={domain.title}
                  style={{
                    background: '#070a11',
                    border: '1px solid rgba(111, 182, 255, 0.14)',
                    borderRadius: 'var(--radius-card-sm)',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)', letterSpacing: '0.02em' }}>
                    {domain.title}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {domain.stack.map((t) => (
                      <span
                        key={t}
                        style={{
                          background: 'rgba(111, 182, 255, 0.08)',
                          border: '1px solid rgba(111, 182, 255, 0.24)',
                          color: 'var(--accent-cyan)',
                          fontSize: 'var(--text-xs)',
                          padding: '5px 12px',
                          borderRadius: 'var(--radius-pill)',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 600,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 5. CERTIFICATION PREVIEW (With Emerging Hover Cards) ─── */}
      <section className="section" style={{ padding: '0 0' }} aria-label="Certifications Preview">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '36px', flexWrap: 'wrap', gap: '20px' }}
          >
            <div style={{ maxWidth: '680px' }}>
              <span className="section-kicker">
                [ VERIFIED CREDENTIALS ]
              </span>
              <h2
                style={{
                  fontSize: 'clamp(1.7rem, 3vw, 2.4rem)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginTop: '8px',
                  letterSpacing: '0.03em',
                }}
              >
                Specializations & Continuous Competency
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginTop: '8px' }}>
                Directly explore verified specializations from Microsoft Learn and Tutedude with authentic credentials and curriculum records.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/certifications', 'certifications')}
              className="btn btn-secondary btn-md"
            >
              View All {specializations.length} Certifications <ArrowRight size={14} aria-hidden="true" />
            </button>
          </motion.div>

          <div className="home-credentials-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '24px' }}>
            {previewSpecializations.map((spec, idx) => (
              <motion.div
                key={spec.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <CertificateHoverCard
                  specialization={spec}
                  onNavigate={onNavigate}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. CONTACT CALL TO ACTION BANNER ─── */}
      <section className="section" style={{ padding: '0 0 40px 0' }} aria-label="Contact Call To Action">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              style={{
                borderRadius: 'var(--radius-card-lg)',
                background: 'rgba(13, 18, 30, 0.85)',
                border: '1px solid rgba(111, 182, 255, 0.22)',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.7), 0 0 30px rgba(111, 182, 255, 0.12)',
                padding: '52px 36px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '18px',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <span className="section-kicker">
                [ TRANSMISSION // INITIATE ]
              </span>

              <h2
                style={{
                  fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  maxWidth: '720px',
                  lineHeight: 1.25,
                  letterSpacing: '0.03em',
                }}
              >
                Ready to engineer resilient commerce or autonomous agent systems?
              </h2>

              <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', fontSize: 'var(--text-base)', lineHeight: 1.65 }}>
                Whether you are discussing distributed systems, contract engineering, or high-throughput commercial applications, let's connect.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('/contact', 'contact')}
                className="btn btn-primary btn-lg"
                style={{ marginTop: '10px' }}
              >
                Open Direct Contact Channels <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .home-hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.div>
  );
};
