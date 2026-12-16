import React from 'react';
import { PlusCircle, Compass, QrCode, Tag, ArrowUpRight } from 'lucide-react';

const PLATFORM_FEATURES = [
  {
    icon: PlusCircle,
    title: 'Host Any Event in 60s',
    desc: 'Publish college fests, corporate summits, workshops, or cultural concerts with live seat availability.',
    actionLabel: 'Host Now',
    actionType: 'host',
    color: 'var(--indigo)',
  },
  {
    icon: Compass,
    title: 'Conducted Work & Track Record',
    desc: 'Browse real events our platform has delivered across college campuses and enterprise venues.',
    actionLabel: 'Explore Track Record',
    actionType: 'about',
    color: 'var(--sky)',
  },
  {
    icon: QrCode,
    title: 'Instant QR E-Pass & Calendar',
    desc: 'Generate downloadable high-res .PNG passes with QR verification and export .ICS calendar invites in one click.',
    actionLabel: 'Try Registration',
    actionType: 'registration',
    color: 'var(--rose)',
  },
  {
    icon: Tag,
    title: 'Promo Engine & Pass Wallet',
    desc: 'Apply student discount codes (STUDENT50, SWASTIK20) and keep all booked passes inside your saved wallet.',
    actionLabel: 'Browse Events',
    actionType: 'events',
    color: 'var(--emerald)',
  },
];

export default function FeaturesSection({ onNavigate, onOpenHost }) {
  const handleAction = (type) => {
    if (type === 'host' && onOpenHost) {
      onOpenHost();
    } else if (onNavigate) {
      onNavigate(type);
    }
  };

  return (
    <section
      id="features"
      style={{
        padding: '2.75rem 0',
        position: 'relative',
        background: 'var(--bg-subtle)',
        borderTop: '1px solid var(--border-glass)',
        borderBottom: '1px solid var(--border-glass)',
      }}
    >
      <div className="section-container">
        <div style={{ maxWidth: '660px', marginBottom: '2.25rem' }}>
          <div
            className="font-mono"
            style={{
              fontSize: '0.78rem',
              color: 'var(--indigo)',
              letterSpacing: '0.1em',
              fontWeight: 700,
              marginBottom: '0.5rem',
            }}
          >
            WHY SWASTIK EVENTS
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
            }}
          >
            Platform <span className="text-holo">Capabilities</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {PLATFORM_FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="glass-panel editorial-card"
                style={{
                  borderRadius: '20px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.1rem',
                }}
              >
                <div>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '14px',
                      background: 'var(--pill-bg)',
                      display: 'grid',
                      placeItems: 'center',
                      marginBottom: '1rem',
                    }}
                  >
                    <Icon size={21} color={feat.color} />
                  </div>
                  <h3
                    className="font-display"
                    style={{ fontSize: '1.12rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.45rem' }}
                  >
                    {feat.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                    {feat.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleAction(feat.actionType)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: feat.color,
                    cursor: 'pointer',
                  }}
                >
                  <span>{feat.actionLabel}</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
