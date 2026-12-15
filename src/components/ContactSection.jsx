import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Host a College / Corporate Event');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" style={{ padding: '4.5rem 0 4rem', position: 'relative' }}>
      <div className="section-container">
        <div style={{ maxWidth: '640px', marginBottom: '2.5rem' }}>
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
            <Mail size={14} />
            <span>GET IN TOUCH</span>
          </div>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)', fontWeight: 800, lineHeight: 1.12 }}
          >
            Contact <span className="text-holo">Swastik Events</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.75rem', lineHeight: 1.6 }}>
            Planning a college fest, corporate summit, or sponsorship partnership? Reach out and our
            team will respond within 24 hours.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.75rem',
            alignItems: 'start',
          }}
        >
          {/* Contact Info Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { icon: Mail, label: 'Email Support', value: 'hello@swastikevents.in', color: 'var(--sky)' },
              { icon: Phone, label: 'Event Desk', value: '+91 98765 43210', color: 'var(--rose)' },
              {
                icon: MapPin,
                label: 'Campus & Corporate Hub',
                value: 'Innovation Wing, Main Auditorium Road, India',
                color: 'var(--indigo)',
              },
            ].map((info) => {
              const Icon = info.icon;
              return (
                <div
                  key={info.label}
                  className="glass-panel"
                  style={{
                    borderRadius: '20px',
                    padding: '1.35rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '14px',
                      background: 'var(--pill-bg)',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} color={info.color} />
                  </div>
                  <div>
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {info.label}
                    </div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                      {info.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contact Form */}
          <div className="glass-panel-strong" style={{ borderRadius: '24px', padding: '1.85rem' }}>
            {!sent ? (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    YOUR NAME *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    style={{
                      width: '100%',
                      padding: '0.82rem 0.95rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    EMAIL ADDRESS *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    style={{
                      width: '100%',
                      padding: '0.82rem 0.95rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    INQUIRY TYPE
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.82rem 0.95rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  >
                    <option>Host a College / Corporate Event</option>
                    <option>Ticket &amp; Registration Support</option>
                    <option>Sponsorship &amp; Partnership</option>
                    <option>General Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    MESSAGE *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your event or question..."
                    style={{
                      width: '100%',
                      padding: '0.82rem 0.95rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.92rem',
                      fontFamily: 'var(--font-sans)',
                      outline: 'none',
                      resize: 'vertical',
                    }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '1.75rem 0.5rem' }}>
                <CheckCircle2 size={42} color="var(--sky)" style={{ margin: '0 auto 0.85rem' }} />
                <h3 className="font-display" style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  Message Received!
                </h3>
                <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0 1.25rem', fontSize: '0.9rem' }}>
                  Thanks {name}, our Swastik Events team will reply to {email} shortly.
                </p>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
