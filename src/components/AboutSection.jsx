import React from 'react';
import { Sparkles, Users, Globe, ShieldCheck } from 'lucide-react';
import SpeakersSection from './SpeakersSection';
import StageExplorer3D from './StageExplorer3D';

export default function AboutSection() {
  return (
    <section id="about" style={{ padding: '4.5rem 0 2rem', position: 'relative' }}>
      <div className="section-container">
        <div style={{ maxWidth: '720px', marginBottom: '2.75rem' }}>
          <div
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.78rem',
              color: 'var(--rose)',
              letterSpacing: '0.12em',
              marginBottom: '0.65rem',
              fontWeight: 700,
            }}
          >
            <Sparkles size={14} />
            <span>ABOUT SWASTIK EVENTS</span>
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)',
              fontWeight: 800,
              lineHeight: 1.12,
              color: 'var(--text-primary)',
              marginBottom: '1rem',
            }}
          >
            Built for Every <span className="text-holo">Celebration &amp; Summit</span>
          </h2>
          <p style={{ fontSize: '1.02rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
            Swastik Events is a next-generation spatial event platform where colleges, corporate
            teams, and creators can host, showcase, and manage events in real-time 3D — from DJ
            Nights and Farewell Ceremonies to Global Tech Summits and Esports LANs.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.35rem',
            marginBottom: '3.5rem',
          }}
        >
          {[
            {
              icon: Globe,
              title: 'Host Anywhere',
              desc: 'Publish college fests, corporate summits, or cultural nights live in under 60 seconds.',
              color: 'var(--sky)',
            },
            {
              icon: Users,
              title: 'Seamless Joining',
              desc: 'Attendees filter by category, preview 3D venues, and claim instant downloadable E-Passes.',
              color: 'var(--rose)',
            },
            {
              icon: ShieldCheck,
              title: 'Adaptive 3D Tech',
              desc: 'Lightweight WebGL rendering with automatic OS Dark & Light theme support for every device.',
              color: 'var(--indigo)',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="glass-panel"
                style={{ borderRadius: '22px', padding: '1.6rem' }}
              >
                <Icon size={24} color={item.color} style={{ marginBottom: '0.85rem' }} />
                <h3
                  className="font-display"
                  style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Include Speakers & Interactive 3D Venue Preview inside About */}
      <SpeakersSection />
      <StageExplorer3D />
    </section>
  );
}
