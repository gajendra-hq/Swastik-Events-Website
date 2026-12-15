import React, { useState } from 'react';
import { Ticket, CheckCircle2, Download, Sparkles } from 'lucide-react';
import { PASS_TIERS } from '../data/eventsData';
import HoloPass3D from './HoloPass3D';

export default function RegistrationSection({ events, onBookPass }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [org, setOrg] = useState('');
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id || '');
  const [tierId, setTierId] = useState(PASS_TIERS[1].id);
  const [submittedId, setSubmittedId] = useState('');

  const selectedEvent = events.find((e) => e.id === selectedEventId) || events[0];
  const selectedTier = PASS_TIERS.find((t) => t.id === tierId) || PASS_TIERS[1];

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = Math.random().toString(36).substring(2, 7).toUpperCase();
    setSubmittedId(`SWK-REG-${code}`);
  };

  const handleDownload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 460;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 900, 460);
    grad.addColorStop(0, '#06080d');
    grad.addColorStop(1, '#111827');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 460);

    const border = ctx.createLinearGradient(0, 0, 900, 460);
    border.addColorStop(0, '#f97316');
    border.addColorStop(1, '#38bdf8');
    ctx.strokeStyle = border;
    ctx.lineWidth = 8;
    ctx.strokeRect(16, 16, 868, 428);

    ctx.fillStyle = '#f97316';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('SWASTIK EVENTS // REGISTRATION PASS', 48, 68);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText((selectedEvent?.title || selectedTier.name).slice(0, 34), 48, 136);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(`ATTENDEE: ${name.toUpperCase()}`, 48, 210);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '20px sans-serif';
    ctx.fillText(`${org || 'Swastik Guest'}  •  ${selectedTier.name}`, 48, 255);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px monospace';
    ctx.fillText(`REG ID: ${submittedId}   |   EMAIL: ${email}`, 48, 330);

    const link = document.createElement('a');
    link.download = `${submittedId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <section id="registration" style={{ padding: '4.5rem 0 3rem', position: 'relative' }}>
      <div className="section-container">
        <div style={{ maxWidth: '680px', marginBottom: '2.5rem' }}>
          <div
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.78rem',
              color: 'var(--sky)',
              letterSpacing: '0.12em',
              marginBottom: '0.65rem',
              fontWeight: 700,
            }}
          >
            <Ticket size={14} />
            <span>ATTENDEE REGISTRATION</span>
          </div>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)', fontWeight: 800, lineHeight: 1.12 }}
          >
            Event <span className="text-holo">Registration</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.75rem', lineHeight: 1.6 }}>
            Register for any college fest, corporate summit, or concert and download your official
            Swastik Events pass instantly.
          </p>
        </div>

        <div
          className="glass-panel-strong"
          style={{
            borderRadius: '26px',
            padding: '2rem',
            maxWidth: '760px',
            marginBottom: '3rem',
          }}
        >
          {!submittedId ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    FULL NAME *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.94rem',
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
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.94rem',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    PHONE NUMBER *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.94rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    COLLEGE / COMPANY
                  </label>
                  <input
                    type="text"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Organization name"
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.94rem',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    SELECT EVENT *
                  </label>
                  <select
                    value={selectedEventId}
                    onChange={(e) => setSelectedEventId(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.94rem',
                      outline: 'none',
                    }}
                  >
                    {events.map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.title} ({ev.price === 0 ? 'Free' : `₹${ev.price}`})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    PASS TIER
                  </label>
                  <select
                    value={tierId}
                    onChange={(e) => setTierId(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.94rem',
                      outline: 'none',
                    }}
                  >
                    {PASS_TIERS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} (₹{t.price})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '0.4rem', padding: '1rem' }}>
                <Sparkles size={17} />
                <span>Complete Registration</span>
              </button>
            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '1.25rem 0' }}>
              <CheckCircle2 size={44} color="var(--sky)" style={{ margin: '0 auto 0.85rem' }} />
              <h3 className="font-display" style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Registration Confirmed, {name}!
              </h3>
              <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0 1.25rem' }}>
                Registered for <strong>{selectedEvent?.title}</strong> • Pass ID:{' '}
                <span className="font-mono" style={{ color: 'var(--rose)', fontWeight: 700 }}>{submittedId}</span>
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.85rem' }}>
                <button type="button" className="btn-primary" onClick={handleDownload}>
                  <Download size={16} />
                  <span>Download E-Pass (.PNG)</span>
                </button>
                <button type="button" className="btn-ghost" onClick={() => setSubmittedId('')}>
                  <span>Register Another</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Live 3D Holo-Pass Customizer right below */}
      <HoloPass3D onBookPass={onBookPass} />
    </section>
  );
}
