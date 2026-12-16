import React, { useState } from 'react';
import { Ticket, CheckCircle2, Download, Sparkles, Tag, CalendarPlus } from 'lucide-react';
import { PASS_TIERS } from '../data/eventsData';
import { downloadEventPassPNG, downloadCalendarICS, PROMO_CODES } from '../utils/eventExports';
import HoloPass3D from './HoloPass3D';

export default function RegistrationSection({ events, onBookPass, onConfirmBooking }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [org, setOrg] = useState('');
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id || '');
  const [tierId, setTierId] = useState(PASS_TIERS[1].id);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [submittedId, setSubmittedId] = useState('');

  const selectedEvent = events.find((e) => e.id === selectedEventId) || events[0];
  const selectedTier = PASS_TIERS.find((t) => t.id === tierId) || PASS_TIERS[1];

  const baseTotal = selectedTier.price;
  const discount = appliedPromo ? Math.round(baseTotal * appliedPromo.pct) : 0;
  const finalTotal = Math.max(0, baseTotal - discount);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo({ code, ...PROMO_CODES[code] });
      setPromoError('');
    } else {
      setAppliedPromo(null);
      setPromoError('Try STUDENT50 or SWASTIK20');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = Math.random().toString(36).substring(2, 7).toUpperCase();
    const regId = `SWK-REG-${code}`;
    setSubmittedId(regId);

    if (onConfirmBooking) {
      onConfirmBooking(
        {
          id: regId,
          title: `${selectedEvent?.title || 'Summit'} (${selectedTier.name})`,
          date: selectedEvent?.date || 'March 20–22, 2027',
          venue: selectedEvent?.venue || 'Main Campus Arena',
          attendeeName: name,
          email,
          org: org || 'Swastik Guest',
          qty: 1,
          total: finalTotal,
          createdAt: new Date().toLocaleDateString(),
        },
        selectedEvent?.id,
        1
      );
    }
  };

  const handleDownload = () => {
    downloadEventPassPNG({
      title: `${selectedEvent?.title || selectedTier.name}`,
      date: selectedEvent?.date || 'March 20–22, 2027',
      venue: selectedEvent?.venue || 'Main Campus Hub',
      attendeeName: name,
      qty: 1,
      passId: submittedId,
      total: finalTotal,
      email,
    });
  };

  return (
    <section id="registration" style={{ padding: '3.25rem 0 2rem', position: 'relative' }}>
      <div className="section-container">
        <div style={{ maxWidth: '680px', marginBottom: '2.25rem' }}>
          <div
            className="font-mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.78rem',
              color: 'var(--sky)',
              letterSpacing: '0.1em',
              marginBottom: '0.5rem',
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
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.65rem', lineHeight: 1.6 }}>
            Register for any college fest, corporate summit, or concert. Apply student promo codes
            and download your official Swastik Events E-Pass instantly.
          </p>
        </div>

        <div
          className="glass-panel-strong"
          style={{
            borderRadius: '24px',
            padding: '2rem',
            maxWidth: '780px',
            marginBottom: '3rem',
          }}
        >
          {!submittedId ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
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
                      padding: '0.82rem 1rem',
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
                  <label className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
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
                      padding: '0.82rem 1rem',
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
                  <label className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    PHONE NUMBER *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    style={{
                      width: '100%',
                      padding: '0.82rem 1rem',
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
                  <label className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    COLLEGE / COMPANY
                  </label>
                  <input
                    type="text"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Organization name"
                    style={{
                      width: '100%',
                      padding: '0.82rem 1rem',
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
                  <label className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    SELECT EVENT *
                  </label>
                  <select
                    value={selectedEventId}
                    onChange={(e) => setSelectedEventId(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.82rem 1rem',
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
                        {ev.title} ({ev.seatsLeft} seats left)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    PASS TIER
                  </label>
                  <select
                    value={tierId}
                    onChange={(e) => setTierId(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.82rem 1rem',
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

              {/* Promo Code & Summary Row */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  padding: '0.95rem 1.1rem',
                  borderRadius: '14px',
                  background: 'var(--pill-bg)',
                  border: '1px solid var(--border-glass)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo: STUDENT50 / SWASTIK20"
                    style={{
                      padding: '0.55rem 0.85rem',
                      borderRadius: '10px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.84rem',
                      outline: 'none',
                      width: '215px',
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="btn-ghost"
                    style={{ padding: '0.55rem 0.9rem', fontSize: '0.82rem' }}
                  >
                    <Tag size={13} color="var(--indigo)" />
                    <span>Apply</span>
                  </button>
                  {appliedPromo && (
                    <span style={{ fontSize: '0.78rem', color: 'var(--emerald)', fontWeight: 600 }}>
                      -{Math.round(appliedPromo.pct * 100)}% Off
                    </span>
                  )}
                  {promoError && (
                    <span style={{ fontSize: '0.78rem', color: 'var(--rose)' }}>{promoError}</span>
                  )}
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', display: 'block' }}>
                    REGISTRATION TOTAL
                  </span>
                  <span className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--indigo)' }}>
                    {discount > 0 && (
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginRight: '0.45rem' }}>
                        ₹{baseTotal}
                      </span>
                    )}
                    ₹{finalTotal}
                  </span>
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '0.25rem', padding: '0.95rem' }}>
                <Sparkles size={17} />
                <span>Complete Registration (₹{finalTotal})</span>
              </button>
            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '1.25rem 0' }}>
              <CheckCircle2 size={44} color="var(--sky)" style={{ margin: '0 auto 0.85rem' }} />
              <h3 className="font-display" style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Registration Confirmed, {name}!
              </h3>
              <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0 1.25rem' }}>
                Saved to My Passes for <strong>{selectedEvent?.title}</strong> • Pass ID:{' '}
                <span className="font-mono" style={{ color: 'var(--indigo)', fontWeight: 700 }}>{submittedId}</span>
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
                <button type="button" className="btn-primary" onClick={handleDownload}>
                  <Download size={16} />
                  <span>Download E-Pass (.PNG)</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => selectedEvent && downloadCalendarICS(selectedEvent)}
                >
                  <CalendarPlus size={16} color="var(--sky)" />
                  <span>Add to Calendar</span>
                </button>
                <button type="button" className="btn-ghost" onClick={() => setSubmittedId('')}>
                  <span>Register Another</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <HoloPass3D onBookPass={onBookPass} />
    </section>
  );
}
