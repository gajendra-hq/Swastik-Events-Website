import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Ticket, Sparkles, ArrowRight, Download } from 'lucide-react';
import { PASS_TIERS } from '../data/eventsData';
import { soundEngine } from '../utils/soundEngine';

export default function BookingModal({ isOpen, item, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [qty, setQty] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const activeItem = item || {
    title: PASS_TIERS[1].name,
    price: PASS_TIERS[1].price,
    venue: 'All-Access Summit Pass',
    date: 'March 20–22, 2027',
  };

  useEffect(() => {
    if (isOpen) {
      setConfirmed(false);
      setName(item?.prefillName || '');
      setOrg(item?.prefillOrg || '');
      setQty(1);
    }
  }, [isOpen, item]);

  if (!isOpen) return null;

  const total = (activeItem.price || 499) * qty;

  const handleSubmit = (e) => {
    e.preventDefault();
    soundEngine.playPulse();
    const randomCode = Math.random().toString(36).substring(2, 7).toUpperCase();
    setTicketId(`SWK-27-${randomCode}`);
    setConfirmed(true);
  };

  const handleDownloadPass = () => {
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
    ctx.fillText('SWASTIK EVENTS // OFFICIAL E-PASS', 48, 68);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(activeItem.title.slice(0, 34), 48, 138);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '20px sans-serif';
    ctx.fillText(`${activeItem.date}  •  ${activeItem.venue}`, 48, 182);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(`ATTENDEE: ${name.toUpperCase()} (${qty}x)`, 48, 265);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px monospace';
    ctx.fillText(`PASS ID: ${ticketId}   |   TOTAL: ₹${total}`, 48, 325);
    ctx.fillText(`EMAIL: ${email}`, 48, 362);

    const link = document.createElement('a');
    link.download = `${ticketId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(15, 23, 42, 0.45)',
        backdropFilter: 'blur(10px)',
        display: 'grid',
        placeItems: 'center',
        padding: '1rem',
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel-strong"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(520px, 100%)',
          borderRadius: '26px',
          padding: '2rem',
          position: 'relative',
          border: '1px solid rgba(79, 70, 229, 0.25)',
          boxShadow: '0 30px 90px rgba(15, 23, 42, 0.2)',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          style={{
            position: 'absolute',
            top: '1.2rem',
            right: '1.2rem',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: '1px solid rgba(15, 23, 42, 0.12)',
            background: '#ffffff',
            color: 'var(--text-primary)',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        {!confirmed ? (
          <form onSubmit={handleSubmit}>
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.74rem',
                color: 'var(--indigo)',
                fontWeight: 700,
                marginBottom: '0.5rem',
              }}
            >
              <Ticket size={14} />
              <span>INSTANT PASS RESERVATION</span>
            </div>

            <h3 className="font-display" style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.35rem', color: 'var(--text-primary)' }}>
              {activeItem.title}
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '1.35rem' }}>
              {activeItem.date} • {activeItem.venue}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.4rem' }}>
              <div>
                <label className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                  FULL NAME *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter attendee name"
                  style={{
                    width: '100%',
                    padding: '0.8rem 0.95rem',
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
                  placeholder="you@college.edu"
                  style={{
                    width: '100%',
                    padding: '0.8rem 0.95rem',
                    borderRadius: '12px',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--input-bg)',
                    color: 'var(--text-primary)',
                    fontSize: '0.92rem',
                    outline: 'none',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px', gap: '0.8rem' }}>
                <div>
                  <label className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem', fontWeight: 600 }}>
                    COLLEGE / ORG
                  </label>
                  <input
                    type="text"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Department / Campus"
                    style={{
                      width: '100%',
                      padding: '0.8rem 0.95rem',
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
                    PASSES
                  </label>
                  <select
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    style={{
                      width: '100%',
                      padding: '0.8rem 0.65rem',
                      borderRadius: '12px',
                      border: '1px solid var(--border-strong)',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      fontSize: '0.92rem',
                      outline: 'none',
                    }}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n}x
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.95rem 1.1rem',
                borderRadius: '14px',
                background: 'rgba(79, 70, 229, 0.07)',
                border: '1px solid rgba(79, 70, 229, 0.2)',
                marginBottom: '1.25rem',
              }}
            >
              <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Payable</span>
              <span className="font-display" style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--indigo)' }}>
                ₹{total}
              </span>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.95rem' }}>
              <span>Confirm &amp; Generate Digital Pass</span>
              <ArrowRight size={17} />
            </button>
          </form>
        ) : (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid var(--emerald)',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 1.15rem',
              }}
            >
              <CheckCircle2 size={32} color="var(--emerald)" />
            </div>

            <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--emerald)', letterSpacing: '0.1em', fontWeight: 700 }}>
              BOOKING CONFIRMED
            </div>
            <h3 className="font-display" style={{ fontSize: '1.75rem', fontWeight: 800, margin: '0.4rem 0 0.6rem', color: 'var(--text-primary)' }}>
              You’re In, {name.split(' ')[0]}!
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.4rem' }}>
              Your {qty}x pass for <strong>{activeItem.title}</strong> is ready. Show this Pass ID at
              the Swastik Events Smart Gate.
            </p>

            <div
              style={{
                padding: '1.1rem',
                borderRadius: '16px',
                background: 'rgba(79, 70, 229, 0.05)',
                border: '1px dashed rgba(79, 70, 229, 0.45)',
                marginBottom: '1.5rem',
              }}
            >
              <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                DIGITAL PASS ID
              </div>
              <div
                className="font-mono"
                style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--indigo)', marginTop: '0.25rem' }}
              >
                {ticketId}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                Sent to {email}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <button type="button" className="btn-primary" onClick={handleDownloadPass} style={{ width: '100%' }}>
                <Download size={16} />
                <span>Download E-Pass (.PNG)</span>
              </button>
              <button type="button" className="btn-ghost" onClick={onClose} style={{ width: '100%' }}>
                <Sparkles size={16} />
                <span>Back to Swastik Events</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
