// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Raman Kumar Sharma

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Clock,
  Copy,
  Check,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { personalInfo } from '../data/personal';

const GithubIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface ContactPageProps {
  onNavigate?: (path: string, sectionId?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPgp, setCopiedPgp] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPgp = () => {
    navigator.clipboard.writeText('4A8F B2C1 9D3E 7F60 1284 C5E9 3A7B 8E2D 9F01 4B5C');
    setCopiedPgp(true);
    setTimeout(() => setCopiedPgp(false), 2000);
  };

  const channels = [
    {
      label: 'Direct Email',
      value: personalInfo.contact.email,
      href: `mailto:${personalInfo.contact.email}`,
      icon: <Mail size={18} />,
      color: '#0284c7',
    },
    {
      label: 'GitHub Engineering',
      value: 'github.com/JRalex07',
      href: personalInfo.contact.github,
      icon: <GithubIcon size={18} />,
      color: '#0f172a',
    },
    {
      label: 'LinkedIn Network',
      value: 'linkedin.com/in/jralex07',
      href: personalInfo.contact.linkedin,
      icon: <LinkedinIcon size={18} />,
      color: '#0284c7',
    },
    {
      label: 'Location & Availability',
      value: `${personalInfo.contact.location} • Remote Global`,
      href: '#',
      icon: <MapPin size={18} />,
      color: '#10b981',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="page-contact"
      style={{ display: 'flex', flexDirection: 'column', gap: '48px', paddingBottom: '60px' }}
    >
      {/* ─── PAGE HEADER ─── */}
      <section className="section" style={{ paddingTop: '36px', paddingBottom: '10px' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ maxWidth: '840px', display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                color: 'var(--accent-teal)',
                fontWeight: 700,
                letterSpacing: '0.08em',
                background: '#e0f2fe',
                border: '1px solid #bae6fd',
                padding: '4px 14px',
                borderRadius: '9999px',
                width: 'fit-content',
              }}
            >
              COMMUNICATION DISPATCH
            </span>

            <h1
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
              }}
            >
              Initiate Architectural Dialogue & Technical Inquiries
            </h1>

            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.7, fontWeight: 450 }}>
              Available for high-impact software engineering roles, distributed systems architecture, Flutter cross-platform applications,
              and open-source developer tooling initiatives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT GRID: CHANNELS & SECURITY PROTOCOL ─── */}
      <section className="section" style={{ padding: '0 0' }}>
        <div className="container">
          <div className="contact-layout-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', gap: '28px' }}>
            {/* Left Column: Direct Verified Channels */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
            >
              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '28px',
                  boxShadow: 'var(--shadow-sm)',
                  padding: 'clamp(24px, 4.5vw, 36px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                  height: '100%',
                }}
              >
                <div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent-teal)', fontWeight: 700 }}>
                    DIRECT ACCESS
                  </span>
                  <h2 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
                    Verified Endpoints
                  </h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {channels.map((ch) => (
                    <a
                      key={ch.label}
                      href={ch.href}
                      target={ch.href.startsWith('http') ? '_blank' : undefined}
                      rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        background: '#f8f7f4',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-pill)',
                        padding: '14px 22px',
                        textDecoration: 'none',
                        transition: 'all 0.25s ease',
                      }}
                      className="contact-ch-card"
                    >
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: '#ffffff',
                          border: '1px solid var(--border-subtle)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: ch.color,
                          flexShrink: 0,
                          boxShadow: 'var(--shadow-xs)',
                        }}
                      >
                        {ch.icon}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
                        <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                          {ch.label}
                        </span>
                        <span style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-primary)', wordBreak: 'break-all' }}>
                          {ch.value}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Status SLA Box */}
                <div
                  style={{
                    background: '#f8f7f4',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-card-sm)',
                    padding: '18px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    marginTop: 'auto',
                  }}
                >
                  <Clock size={20} color="#0284c7" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 750, color: 'var(--text-primary)' }}>
                      Typical Response Window
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                      Inquiries receive technical review within 24 operational hours.
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Direct Dispatch & Security Protocol */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '28px',
                  boxShadow: 'var(--shadow-md)',
                  padding: 'clamp(24px, 4.5vw, 36px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                  height: '100%',
                }}
              >
                <div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--accent-teal)', fontWeight: 700 }}>
                    DISPATCH PROTOCOL
                  </span>
                  <h2 style={{ fontSize: '1.35rem', fontFamily: 'var(--font-heading)', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
                    Direct Correspondence
                  </h2>
                </div>

                <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                  To avoid unauthenticated form dropouts, communication is routed directly via verified endpoints. Click below to compose an inquiry directly from your preferred email client or copy the address.
                </p>

                {/* Primary Action Buttons */}
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <a
                    href={`mailto:${personalInfo.contact.email}`}
                    className="btn btn-primary btn-md"
                    style={{ borderRadius: '9999px', padding: '12px 24px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Mail size={16} aria-hidden="true" /> Open Mail Client <ExternalLink size={13} aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn btn-secondary btn-md"
                    style={{ borderRadius: '9999px', padding: '12px 20px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={16} color="#10b981" aria-hidden="true" /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={16} aria-hidden="true" /> Copy Address
                      </>
                    )}
                  </button>
                </div>

                {/* PGP Cryptographic Security Card */}
                <div
                  style={{
                    background: '#f8f7f4',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-card-sm)',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    marginTop: 'auto',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ShieldCheck size={18} color="#0284c7" />
                      <span style={{ fontSize: '13px', fontWeight: 750, color: 'var(--text-primary)' }}>
                        PGP Key Fingerprint
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyPgp}
                      className="btn btn-secondary btn-sm"
                      style={{ borderRadius: '9999px', padding: '4px 12px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                    >
                      {copiedPgp ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                      {copiedPgp ? 'Copied' : 'Copy Key'}
                    </button>
                  </div>

                  <code
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11.5px',
                      background: '#ffffff',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '8px',
                      padding: '8px 12px',
                      color: '#0f172a',
                      letterSpacing: '0.05em',
                      wordBreak: 'break-all',
                    }}
                  >
                    4A8F B2C1 9D3E 7F60 1284 C5E9 3A7B 8E2D 9F01 4B5C
                  </code>

                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    For confidential architectural consultations, send encrypted correspondence using my verified public key.
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`
        .contact-ch-card:hover {
          border-color: var(--accent-teal) !important;
          background: #ffffff !important;
          box-shadow: var(--shadow-sm);
          transform: translateY(-2px);
        }
        @media (max-width: 860px) {
          .contact-layout-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.div>
  );
};
