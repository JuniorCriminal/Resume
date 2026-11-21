// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Raman Kumar Sharma

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ArrowRight,
  Globe,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Package,
  BookOpen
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
  // Production commercial systems for the Featured Engineering Architectures section
  const featuredProductionProjects = projects
    .filter((p) => p.isFeatured && p.category !== 'Open-Source Infrastructure')
    .slice(0, 2);

  // Dynamic pub.dev metadata for MetaMantle
  const [pubStats, setPubStats] = useState<{ version: string; points: string }>({
    version: '0.3.0',
    points: '160/160',
  });

  useEffect(() => {
    let active = true;
    fetch('https://pub.dev/api/packages/meta_mantle')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.latest?.version) {
          setPubStats((prev) => ({ ...prev, version: data.latest.version }));
        }
      })
      .catch(() => {});

    fetch('https://pub.dev/api/packages/meta_mantle/score')
      .then((res) => (res.ok ? res.json() : null))
      .then((score) => {
        if (active && typeof score?.grantedPoints === 'number' && score.grantedPoints > 0) {
          setPubStats((prev) => ({ ...prev, points: `${score.grantedPoints}/${score.maxPoints || 160}` }));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  // Exactly 3 featured certificates for Homepage preview:
  // 1. Flutter — Tutedude (TD-RAMA-FL-1356, 30 July 2026)
  // 2. Tooling, MCP, and Agent Execution Environments — Microsoft (16 September 2026)
  // 3. Designing Agent Architecture and SDLC Integration — Microsoft (16 September 2026)
  const homeFeaturedCertIds = ['spec-flutter', 'spec-mcp-agent-env', 'spec-agent-sdlc'];
  const previewSpecializations = homeFeaturedCertIds
    .map((id) => specializations.find((s) => s.id === id))
    .filter((s): s is (typeof specializations)[0] => Boolean(s));

  // Hero Scroll-linked Parallax & Move Animations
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
  const heroOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.15]);
  const heroScale = useTransform(smoothProgress, [0, 1], [1, 0.95]);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="page-home"
      style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}
    >
      {/* ─── 1. HERO SECTION WITH SCROLL REVEAL & 3D SCULPTURE ─── */}
      <section
        ref={heroRef}
        className="section home-hero-section"
        style={{ paddingTop: '40px', paddingBottom: '20px', position: 'relative' }}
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
              {/* Refined Status Pill */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#ffffff',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-xs)',
                  padding: '6px 16px',
                  borderRadius: '9999px',
                  width: 'fit-content',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#0284c7',
                    boxShadow: '0 0 8px rgba(2, 132, 199, 0.5)',
                  }}
                />
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }}>
                  SYSTEMS & COMMERCE ARCHITECT
                </span>
              </div>

              {/* Headline */}
              <div>
                <h1
                  style={{
                    fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
                    fontWeight: 900,
                    fontFamily: 'var(--font-heading)',
                    letterSpacing: '-0.03em',
                    lineHeight: 1.1,
                    color: 'var(--text-primary)',
                    marginBottom: '14px',
                  }}
                >
                  {personalInfo.name}
                  <span
                    style={{
                      display: 'block',
                      color: 'var(--accent-teal)',
                      fontSize: 'clamp(1.3rem, 2.4vw, 2rem)',
                      fontWeight: 750,
                      marginTop: '8px',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    Distributed Commerce, Agentic Protocols & Mobile Systems
                  </span>
                </h1>

                <p
                  style={{
                    fontSize: 'clamp(1rem, 1.4vw, 1.18rem)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    maxWidth: '680px',
                    fontWeight: 450,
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
                  Explore Projects <ArrowRight size={16} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/certifications', 'certifications')}
                  className="btn btn-secondary btn-lg"
                >
                  <ShieldCheck size={16} color="#0284c7" aria-hidden="true" /> 11 Verified Credentials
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

            {/* Right: Interactive 3D Hero Sculpture */}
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

      {/* ─── 2. CONCISE ABOUT PREVIEW ─── */}
      <section className="section" style={{ padding: '0 0' }} aria-label="About Preview">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-card liquid-glass-tier-interactive home-about-card"
            style={{
              borderRadius: 'var(--radius-card)',
              alignItems: 'center',
            }}
          >
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--accent-teal)', fontWeight: 700, letterSpacing: '0.03em' }}>
                About the Architect
              </span>
              <h2
                style={{
                  fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginTop: '8px',
                  marginBottom: '14px',
                }}
              >
                Engineering with Formal Invariants & Clean Separation of Concerns
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 'var(--text-sm)' }}>
                I specialize in translating complex commercial requirements into decoupled, highly observable systems.
                From architecting offline-first mobile synchronization in Flutter to implementing Model Context Protocol (MCP)
                execution guardrails and blazing fast React storefronts, my work is built to be deterministic, observable, and production-ready.
              </p>
              <div style={{ marginTop: '20px' }}>
                <button
                  type="button"
                  onClick={() => onNavigate('/about', 'about')}
                  className="btn btn-secondary btn-md"
                >
                  Read Full Philosophy & System Journey <ChevronRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Quick Principles Column */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                background: '#f8f7f4',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-card-sm)',
                padding: '20px',
              }}
            >
              {[
                { title: 'Zero State Fragmentation', desc: 'Single source of truth via event-driven synchronization' },
                { title: 'Deterministic Tool Sandboxing', desc: 'Strict token budgets and policy guardrails for AI agents' },
                { title: 'Sub-Second Responsiveness', desc: 'No bloated bundles or unnecessary runtime indirection' },
              ].map((item) => (
                <div key={item.title} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={16} color="#0284c7" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>{item.title}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── 3. CURATED FEATURED PROJECTS PREVIEW ─── */}
      <section className="section" style={{ padding: '0 0' }} aria-label="Featured Projects Preview">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '20px' }}
          >
            <div style={{ maxWidth: '680px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--accent-teal)', fontWeight: 700, letterSpacing: '0.03em' }}>
                Portfolio Spotlight
              </span>
              <h2
                style={{
                  fontSize: 'clamp(1.7rem, 3vw, 2.3rem)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginTop: '6px',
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
            {featuredProductionProjects.map((proj, idx) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="liquid-glass-card liquid-glass-tier-interactive"
                style={{
                  borderRadius: 'var(--radius-card)',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  position: 'relative',
                  background: '#ffffff',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--text-xs)',
                        color: 'var(--accent-teal)',
                        background: '#e0f2fe',
                        border: '1px solid #bae6fd',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-pill)',
                        fontWeight: 700,
                      }}
                    >
                      {proj.category}
                    </span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      {proj.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                    {proj.title}
                  </h3>

                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {proj.subtitle}
                  </p>

                  {/* Live Link Buttons — Direct functional grouping with project summary */}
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

                  {/* Architecture Highlights */}
                  <div
                    style={{
                      background: '#f8f7f4',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-card-sm)',
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      marginTop: '6px',
                    }}
                  >
                    <span style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--accent-teal)', fontWeight: 700 }}>
                      KEY SYSTEM HIGHLIGHTS
                    </span>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', margin: 0, padding: 0 }}>
                      {proj.keyFeatures.slice(0, 3).map((feat, i) => (
                        <li key={i} style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', display: 'flex', gap: '8px' }}>
                          <span style={{ color: 'var(--accent-teal)' }} aria-hidden="true">•</span> {feat}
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
                          background: '#ffffff',
                          border: '1px solid var(--border-subtle)',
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

      {/* ─── 3.5. DEDICATED OPEN SOURCE ENGINEERING SECTION ─── */}
      <section className="section" style={{ padding: '0 0' }} aria-label="Open Source Engineering">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginBottom: '28px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--accent-teal)',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                Open Source Engineering · Developer Infrastructure
              </span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(1.7rem, 3vw, 2.3rem)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                color: 'var(--text-primary)',
                margin: '0 0 10px 0',
              }}
            >
              Developer Infrastructure & Systems Tooling
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', margin: 0, maxWidth: '780px', lineHeight: 1.6 }}>
              Production-tested open-source Dart and Flutter developer infrastructure designed to solve real architectural bottlenecks in cross-platform crawlability, deterministic state synchronization, and native server rendering.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-card liquid-glass-tier-interactive"
            style={{
              borderRadius: 'var(--radius-card)',
              padding: 'clamp(24px, 4.5vw, 40px)',
              display: 'flex',
              flexDirection: 'column',
              gap: '26px',
              position: 'relative',
              background: '#ffffff',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-md)',
              overflow: 'hidden',
            }}
          >
            {/* Top Accent Gradient Line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, #0284c7, #10b981, #06b6d4, #0284c7)',
              }}
              aria-hidden="true"
            />

            {/* Header: Badges & Live Metadata */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--accent-teal)',
                      background: '#e0f2fe',
                      border: '1px solid #bae6fd',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-pill)',
                      fontWeight: 700,
                    }}
                  >
                    Open-Source Developer Infrastructure
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-xs)',
                      color: '#059669',
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-pill)',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} />
                    Verified Publisher: alex.runs-on.dev
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-xs)',
                      color: '#0284c7',
                      background: '#f0f9ff',
                      border: '1px solid #bae6fd',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-pill)',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#0284c7' }} />
                    {pubStats.points} Pub Points (100% Score)
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    margin: '4px 0 0',
                    lineHeight: 1.25,
                  }}
                >
                  MetaMantle — SEO Infrastructure for Flutter Web
                </h3>
              </div>

              {/* Dynamic Badges with Verified Fallbacks */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <a
                  href="https://pub.dev/packages/meta_mantle"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MetaMantle on pub.dev"
                  style={{ display: 'inline-flex', textDecoration: 'none' }}
                >
                  <img
                    src="https://img.shields.io/pub/v/meta_mantle.svg?color=0284c7&label=pub.dev&logo=dart"
                    alt={`pub.dev version ${pubStats.version}`}
                    style={{ height: '22px', borderRadius: '4px' }}
                  />
                </a>
                <a
                  href="https://pub.dev/packages/meta_mantle/score"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MetaMantle Pub Points 160/160"
                  style={{ display: 'inline-flex', textDecoration: 'none' }}
                >
                  <img
                    src="https://img.shields.io/badge/pub%20points-160%2F160-0284c7.svg?logo=dart"
                    alt={`pub points ${pubStats.points}`}
                    style={{ height: '22px', borderRadius: '4px' }}
                  />
                </a>
                <a
                  href="https://pub.dev/publishers/alex.runs-on.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Verified Publisher alex.runs-on.dev"
                  style={{ display: 'inline-flex', textDecoration: 'none' }}
                >
                  <img
                    src="https://img.shields.io/pub/publisher/meta_mantle.svg?color=0284c7"
                    alt="Verified Publisher alex.runs-on.dev"
                    style={{ height: '22px', borderRadius: '4px' }}
                  />
                </a>
                <a
                  href="https://github.com/JRalex07/meta_mantle/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MIT License"
                  style={{ display: 'inline-flex', textDecoration: 'none' }}
                >
                  <img
                    src="https://img.shields.io/badge/License-MIT-10b981.svg"
                    alt="MIT License"
                    style={{ height: '22px', borderRadius: '4px' }}
                  />
                </a>
              </div>
            </div>

            {/* Technical Purpose & Architectural Description */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
                Single-page applications (SPAs) built with Flutter Web compile to WebAssembly or HTML5 Canvas. Traditional search engine bots (Googlebot, Bingbot) and social media scrapers (Twitterbot, LinkedIn, Slack) inspect raw HTTP payloads and frequently fail to discover or index content before client-side WebAssembly hydrates.
              </p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
                <strong>MetaMantle</strong> resolves this platform limitation natively. It is architected around four coordinated engines providing complete document metadata lifecycle management, pre-deployment static HTML generation, and zero-headless-browser Dart server-side rendering (SSR).
              </p>
            </div>

            {/* 4 Architectural Engines Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '16px',
              }}
            >
              {[
                {
                  title: 'Engine A — Runtime Web DOM (MetaHead)',
                  desc: 'Reactively synchronizes browser <head>, Open Graph cards, and JSON-LD structured data during screen transitions using modern package:web and dart:js_interop with Wasm (dart2wasm) readiness.',
                },
                {
                  title: 'Engine B — Static Pre-Rendering CLI',
                  desc: 'Compiles Flutter Web (build/web) and injects route-specific semantic HTML, XML sitemaps, and robots.txt with an automated client hydration handshake (window.__mantleClientReady).',
                },
                {
                  title: 'Engine C — Native Dart SSR Engine',
                  desc: 'Executes request-time server rendering in pure Dart VM, delivering sub-50ms responses to web crawlers with cryptographic SHA-256 ETags and zero headless browser overhead.',
                },
                {
                  title: 'Engine D — Multi-View Hybrid DOM',
                  desc: 'Mounts interactive Flutter Web Multi-View widgets strictly inside scoped HTML containers (#flutter-island) alongside an accessible, 100% crawlable semantic HTML document.',
                },
              ].map((engine) => (
                <div
                  key={engine.title}
                  style={{
                    background: '#f8f7f4',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-card-sm)',
                    padding: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <span style={{ fontSize: '13px', fontWeight: 750, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                    {engine.title}
                  </span>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                    {engine.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Technical Specifications & Verification */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                padding: '16px 20px',
                background: '#f1f5f9',
                borderRadius: 'var(--radius-card-sm)',
                border: '1px solid #e2e8f0',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--accent-teal)', fontWeight: 700, textTransform: 'uppercase' }}>
                  Enterprise Features & Standards Compliance
                </span>
                <span style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 600 }}>
                  13 Strongly Typed Schema.org JSON-LD Generators · In-Line SSRF Guard (`SsrfGuard`) · RFC 5861 `stale-while-revalidate` Cache
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', background: '#ffffff', border: '1px solid #cbd5e1', padding: '3px 8px', borderRadius: '4px', color: '#475569' }}>
                  Dart &ge; 3.13
                </span>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', background: '#ffffff', border: '1px solid #cbd5e1', padding: '3px 8px', borderRadius: '4px', color: '#475569' }}>
                  Flutter &ge; 3.47
                </span>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', background: '#dcfce7', border: '1px solid #86efac', padding: '3px 8px', borderRadius: '4px', color: '#166534', fontWeight: 700 }}>
                  Wasm Ready
                </span>
              </div>
            </div>

            {/* Action Links & Technology Tags */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingTop: '4px' }}>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <a
                  href="https://pub.dev/packages/meta_mantle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-md"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}
                >
                  <Package size={15} aria-hidden="true" /> View on pub.dev <ExternalLink size={13} aria-hidden="true" />
                </a>

                <a
                  href="https://github.com/JRalex07/meta_mantle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-md"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}
                >
                  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  Explore GitHub Repository <ExternalLink size={13} aria-hidden="true" />
                </a>

                <a
                  href="https://metamantle.alex.runs-on.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-md"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}
                >
                  <BookOpen size={15} aria-hidden="true" /> Read Documentation <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>

              {/* Technologies */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginRight: '4px' }}>
                  STACK:
                </span>
                {[
                  'Dart',
                  'Flutter',
                  'Flutter Web',
                  'SEO',
                  'Semantic DOM',
                  'Static Generation',
                  'Native Dart SSR',
                  'WebAssembly (Wasm)',
                  'JSON-LD Schema',
                  'package:web',
                  'Multi-View Islands',
                ].map((tech) => (
                  <span
                    key={tech}
                    style={{
                      background: '#ffffff',
                      border: '1px solid var(--border-subtle)',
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
            className="liquid-glass-card liquid-glass-tier-interactive"
            style={{
              borderRadius: 'var(--radius-card)',
              padding: '36px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              position: 'relative',
              background: '#ffffff',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--accent-teal)', fontWeight: 700, letterSpacing: '0.03em' }}>
                Technical Capabilities
              </span>
              <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
                Production Stacks & Architectural Protocols
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '16px' }}>
              {[
                { title: 'Mobile Client Engineering', stack: ['Flutter', 'Dart', 'BLoC Pattern', 'SQLite Cache', 'Background Geolocator'] },
                { title: 'Web & Distributed Commerce', stack: ['React', 'TypeScript', 'Vite', 'RESTful Endpoints', 'WebSocket Sync'] },
                { title: 'Agent Runtimes & MCP', stack: ['Model Context Protocol', 'JSON-RPC 2.0', 'Python Sandboxes', 'Token Budgets'] },
                { title: 'Data & Telemetry', stack: ['Power BI Analytics', 'DAX Pipelines', 'State Machines', 'Logging Traces'] },
              ].map((domain) => (
                <div
                  key={domain.title}
                  style={{
                    background: '#f8f7f4',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-card-sm)',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 750, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                    {domain.title}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {domain.stack.map((t) => (
                      <span
                        key={t}
                        style={{
                          background: '#e0f2fe',
                          border: '1px solid #bae6fd',
                          color: 'var(--accent-teal)',
                          fontSize: 'var(--text-xs)',
                          padding: '6px 12px',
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
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '20px' }}
          >
            <div style={{ maxWidth: '680px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--accent-teal)', fontWeight: 700, letterSpacing: '0.03em' }}>
                Verified Credentials
              </span>
              <h2
                style={{
                  fontSize: 'clamp(1.7rem, 3vw, 2.3rem)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  marginTop: '6px',
                }}
              >
                Specializations & Continuous Competency
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginTop: '6px' }}>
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
                background: '#ffffff',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-md)',
                padding: '48px 36px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '18px',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--accent-teal)',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  background: '#e0f2fe',
                  padding: '4px 14px',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid #bae6fd',
                }}
              >
                Start an Architectural Dialogue
              </span>

              <h2
                style={{
                  fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 900,
                  color: 'var(--text-primary)',
                  maxWidth: '720px',
                  lineHeight: 1.2,
                }}
              >
                Ready to engineer resilient commerce or autonomous agent systems?
              </h2>

              <p style={{ color: 'var(--text-secondary)', maxWidth: '580px', fontSize: 'var(--text-base)', lineHeight: 1.6 }}>
                Whether you are discussing distributed systems, contract engineering, or high-throughput commercial applications, let's connect.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('/contact', 'contact')}
                className="btn btn-primary btn-lg"
                style={{ marginTop: '8px' }}
              >
                Open Direct Contact Channels <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .home-hero-grid,
          .home-about-card {
            grid-template-columns: 1fr !important;
          }
          .home-about-card {
            padding: clamp(20px, 5vw, 32px) !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </motion.div>
  );
};
