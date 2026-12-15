import React, { useState } from 'react';
import { ArrowUp, Mail, Phone, MapPin, Send, CheckCircle2, PlusCircle } from 'lucide-react';

export default function Footer({ onNavigate, onOpenHost }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 10,
        padding: '3.5rem 0 2rem',
        borderTop: '1px solid var(--border-glass)',
        background: 'var(--bg-footer)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div className="section-container">
        {/* 4-Column Professional Event Platform Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '2.25rem',
            paddingBottom: '2.75rem',
            borderBottom: '1px solid var(--border-glass)',
          }}
        >
          {/* Col 1: Brand & Host CTA */}
          <div>
            <div
              className="font-display"
              style={{
                fontWeight: 800,
                fontSize: '1.25rem',
                color: 'var(--text-primary)',
                marginBottom: '0.75rem',
              }}
            >
              Swastik <span style={{ color: 'var(--indigo)' }}>Events</span>
            </div>
            <p
              style={{
                fontSize: '0.9rem',
                lineHeight: 1.65,
                color: 'var(--text-secondary)',
                marginBottom: '1.25rem',
              }}
            >
              A spatial 3D event platform for colleges, corporate summits, concerts, and
              communities to host and join memorable experiences effortlessly.
            </p>
            <button
              type="button"
              onClick={onOpenHost}
              className="btn-ghost"
              style={{ padding: '0.55rem 1.05rem', fontSize: '0.84rem' }}
            >
              <PlusCircle size={15} color="var(--indigo)" />
              <span>Host an Event</span>
            </button>
          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h4
              className="font-display"
              style={{
                fontSize: '0.95rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '1rem',
              }}
            >
              Explore Platform
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { id: 'home', label: 'Home' },
                { id: 'events', label: 'Browse Events' },
                { id: 'about', label: 'About & 3D Venue' },
                { id: 'registration', label: 'Registration & 3D Pass' },
                { id: 'contact', label: 'Contact & Support' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate(link.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: 'var(--text-secondary)',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.color = 'var(--indigo)')}
                    onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Event Categories & Support */}
          <div>
            <h4
              className="font-display"
              style={{
                fontSize: '0.95rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '1rem',
              }}
            >
              Event Categories
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem' }}>
              {[
                'College Fests & Hackathons',
                'Corporate & Tech Summits',
                'DJ Nights & Concerts',
                'Esports LAN Tournaments',
                'Hands-On Workshops',
              ].map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('events')}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: 'var(--text-secondary)',
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.color = 'var(--sky)')}
                    onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Community Updates */}
          <div>
            <h4
              className="font-display"
              style={{
                fontSize: '0.95rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '1rem',
              }}
            >
              Stay Updated &amp; Contact
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1.1rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Mail size={14} color="var(--indigo)" /> hello@swastikevents.in
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Phone size={14} color="var(--sky)" /> +91 98765 43210
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <MapPin size={14} color="var(--rose)" /> Innovation Wing, Campus Hub
              </span>
            </div>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.45rem' }}>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Get event alerts..."
                  style={{
                    flex: 1,
                    minWidth: 0,
                    padding: '0.58rem 0.85rem',
                    borderRadius: '999px',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--input-bg)',
                    color: 'var(--text-primary)',
                    fontSize: '0.84rem',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  aria-label="Subscribe for updates"
                  className="btn-primary"
                  style={{ padding: '0.58rem 0.9rem', fontSize: '0.84rem' }}
                >
                  <Send size={14} />
                </button>
              </form>
            ) : (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.84rem',
                  color: 'var(--emerald)',
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={15} />
                <span>Subscribed to event alerts!</span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          style={{
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            © 2027 Swastik Events. Built for College, Corporate &amp; Cultural Experiences.
          </span>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="btn-ghost"
            style={{ padding: '0.48rem 0.95rem', fontSize: '0.82rem' }}
          >
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
