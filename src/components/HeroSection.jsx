import React from 'react';
import { ArrowUpRight, PlusCircle, Box, Calendar, Ticket } from 'lucide-react';

export default function HeroSection({ onPulse, onNavigate, onOpenHost }) {
  return (
    <section
      id="hero"
      onClick={onPulse}
      style={{
        paddingTop: '7.5rem',
        paddingBottom: '3.5rem',
        position: 'relative',
        cursor: 'crosshair',
      }}
    >
      <div className="section-container" style={{ width: '100%' }}>
        <div
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <div
            className="glass-panel"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.45rem 1rem',
              borderRadius: '999px',
              marginBottom: '1.5rem',
            }}
          >
            <span className="pulse-dot" />
            <span
              className="font-mono"
              style={{ fontSize: '0.74rem', letterSpacing: '0.08em', color: 'var(--text-primary)', fontWeight: 600 }}
            >
              SWASTIK EVENTS • COLLEGE &amp; CORPORATE PLATFORM
            </span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.5rem, 5.2vw, 4.4rem)',
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: '-0.03em',
              marginBottom: '1.35rem',
              color: 'var(--text-primary)',
            }}
          >
            HOST &amp; JOIN{' '}
            <span className="text-holo" style={{ display: 'block' }}>
              SPATIAL EVENTS
            </span>
          </h1>

          <p
            style={{
              fontSize: '1.1rem',
              lineHeight: 1.7,
              color: 'var(--text-secondary)',
              maxWidth: '600px',
              margin: '0 auto 2.1rem',
            }}
          >
            A clean, interactive 3D platform to discover college fests, corporate summits, and live
            concerts — or publish your own event in seconds.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '1rem',
              marginBottom: '3rem',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigate('events')}
            >
              <span>Explore Events</span>
              <ArrowUpRight size={18} />
            </button>

            <button
              type="button"
              className="btn-ghost"
              onClick={onOpenHost}
              style={{ borderColor: 'rgba(249, 115, 22, 0.35)', color: 'var(--rose)' }}
            >
              <PlusCircle size={17} />
              <span>Host an Event</span>
            </button>
          </div>
        </div>

        {/* Full-Width 3-Card Quick Page Shortcuts */}
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {[
            {
              page: 'about',
              icon: Box,
              title: 'About & 3D Venue',
              sub: 'Speakers & interactive 3D stage modes',
              color: 'var(--indigo)',
            },
            {
              page: 'registration',
              icon: Ticket,
              title: 'Registration & Pass',
              sub: 'Register & customize 3D badge',
              color: 'var(--rose)',
            },
            {
              page: 'contact',
              icon: Calendar,
              title: 'Contact Us',
              sub: 'Host & support desk inquiries',
              color: 'var(--sky)',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.page}
                type="button"
                onClick={() => onNavigate(card.page)}
                className="glass-panel"
                style={{
                  borderRadius: '18px',
                  padding: '1.25rem 1.35rem',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 18px 36px rgba(15, 23, 42, 0.14)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-glass)';
                }}
              >
                <Icon size={22} color={card.color} style={{ marginBottom: '0.65rem' }} />
                <div className="font-display" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {card.title}
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  {card.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
