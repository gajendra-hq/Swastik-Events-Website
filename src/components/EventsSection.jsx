import React, { useState } from 'react';
import { MapPin, Clock, Users, ArrowUpRight, Sparkles, PlusCircle, Search } from 'lucide-react';
import { EVENT_CATEGORIES } from '../data/eventsData';

function TiltEventCard({ event, onBook, isFirst }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovering: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 14;
    const rx = (0.5 - y) * 14;
    setTilt({ rx, ry, mx: x * 100, my: y * 100, hovering: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, hovering: false });
  };

  const seatPct = Math.round(((event.totalSeats - event.seatsLeft) / event.totalSeats) * 100);

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1100px' }}
    >
      <article
        className="glass-panel"
        style={{
          borderRadius: '24px',
          padding: '1.6rem',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${
            tilt.hovering ? '10px' : '0px'
          })`,
          transition: tilt.hovering
            ? 'transform 0.08s ease-out, border-color 0.25s ease'
            : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
          borderColor: tilt.hovering ? event.accent : 'rgba(15, 23, 42, 0.08)',
          boxShadow: tilt.hovering
            ? `0 25px 50px rgba(15, 23, 42, 0.12), 0 0 28px ${event.accent}22`
            : '0 16px 40px rgba(15, 23, 42, 0.06)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle 240px at ${tilt.mx}% ${tilt.my}%, ${event.accent}1a, transparent 70%)`,
            pointerEvents: 'none',
            opacity: tilt.hovering ? 1 : 0,
            transition: 'opacity 0.25s ease',
          }}
        />

        <div style={{ position: 'relative', zIndex: 2 }}>
          {/* Themed Event Banner Image */}
          {event.image && (
            <div
              style={{
                position: 'relative',
                height: '165px',
                borderRadius: '16px',
                overflow: 'hidden',
                marginBottom: '1rem',
                background: 'rgba(99, 102, 241, 0.08)',
              }}
            >
              <img
                src={event.image}
                alt={event.title}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(15,23,42,0.05) 35%, rgba(15,23,42,0.55) 100%)',
                }}
              />
              <span
                className="font-mono"
                style={{
                  position: 'absolute',
                  top: '0.7rem',
                  left: '0.7rem',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  padding: '0.28rem 0.65rem',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.92)',
                  color: event.accent,
                  boxShadow: '0 4px 12px rgba(15,23,42,0.12)',
                }}
              >
                {event.badge}
              </span>
              <span
                className="font-mono"
                style={{
                  position: 'absolute',
                  bottom: '0.65rem',
                  right: '0.75rem',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  background: 'rgba(15, 23, 42, 0.65)',
                  backdropFilter: 'blur(6px)',
                  padding: '0.24rem 0.6rem',
                  borderRadius: '8px',
                }}
              >
                {event.prizePool}
              </span>
            </div>
          )}

          {!event.image && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                marginBottom: '1.1rem',
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  padding: '0.32rem 0.72rem',
                  borderRadius: '999px',
                  background: `${event.accent}18`,
                  border: `1px solid ${event.accent}44`,
                  color: event.accent,
                }}
              >
                {event.badge}
              </span>

              <span
                className="font-mono"
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  background: 'rgba(15, 23, 42, 0.05)',
                  padding: '0.3rem 0.7rem',
                  borderRadius: '8px',
                }}
              >
                {event.prizePool}
              </span>
            </div>
          )}

          <h3
            className="font-display"
            style={{
              fontSize: '1.35rem',
              fontWeight: 700,
              lineHeight: 1.2,
              marginBottom: '0.55rem',
              color: 'var(--text-primary)',
            }}
          >
            {event.title}
          </h3>

          {event.organizer && (
            <div style={{ fontSize: '0.76rem', color: event.accent, fontWeight: 600, marginBottom: '0.65rem' }}>
              Hosted by {event.organizer}
            </div>
          )}

          <p
            style={{
              fontSize: '0.9rem',
              lineHeight: 1.55,
              color: 'var(--text-secondary)',
              marginBottom: '1.15rem',
            }}
          >
            {event.description}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.45rem',
              marginBottom: '1.25rem',
            }}
          >
            {event.highlights.slice(0, 3).map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 500,
                  padding: '0.26rem 0.6rem',
                  borderRadius: '6px',
                  background: 'rgba(15, 23, 42, 0.04)',
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  color: 'var(--text-secondary)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.45rem',
              paddingTop: '0.95rem',
              borderTop: '1px solid rgba(15, 23, 42, 0.08)',
              marginBottom: '1rem',
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={14} color={event.accent} />
              <span>{event.date}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={14} color={event.accent} />
              <span>{event.venue}</span>
            </div>
          </div>

          <div style={{ marginBottom: '1.1rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.75rem',
                marginBottom: '0.35rem',
              }}
            >
              <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Users size={13} /> {event.seatsLeft} seats left
              </span>
              <span className="font-mono" style={{ color: event.accent, fontWeight: 700 }}>
                {seatPct}% Filled
              </span>
            </div>
            <div
              style={{
                height: '6px',
                borderRadius: '999px',
                background: 'rgba(15, 23, 42, 0.07)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${seatPct}%`,
                  height: '100%',
                  background: `linear-gradient(90deg, ${event.accent}, var(--indigo))`,
                  borderRadius: '999px',
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', fontWeight: 600 }}>
                ENTRY FEE
              </span>
              <span className="font-display" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {event.price === 0 ? 'FREE' : `₹${event.price}`}
              </span>
            </div>

            <button
              type="button"
              data-mimo-target={isFirst ? 'join-event-btn' : undefined}
              onClick={() => onBook(event)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.72rem 1.25rem',
                borderRadius: '999px',
                border: `1px solid ${event.accent}`,
                background: `${event.accent}14`,
                color: event.accent,
                fontWeight: 700,
                fontSize: '0.86rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = event.accent;
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = `${event.accent}14`;
                e.currentTarget.style.color = event.accent;
              }}
            >
              <span>Join Event</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function EventsSection({ events, onBookEvent, onOpenHost }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = events.filter((ev) => {
    const matchesCat = activeCategory === 'all' || ev.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      ev.title.toLowerCase().includes(q) ||
      ev.venue.toLowerCase().includes(q) ||
      (ev.organizer && ev.organizer.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <section id="events" style={{ padding: '6rem 0', position: 'relative' }}>
      <div className="section-container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: '2.75rem',
          }}
        >
          <div>
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.78rem',
                color: 'var(--indigo)',
                letterSpacing: '0.12em',
                marginBottom: '0.65rem',
                fontWeight: 700,
              }}
            >
              <Sparkles size={14} />
              <span>HOST OR JOIN LIVE EVENTS</span>
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)',
                fontWeight: 800,
                lineHeight: 1.12,
                color: 'var(--text-primary)',
              }}
            >
              College, Corporate &amp; <span className="text-holo">More</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.55rem' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.48rem 0.95rem',
                borderRadius: '999px',
                border: '1px solid var(--border-strong)',
                background: 'var(--input-bg)',
              }}
            >
              <Search size={14} color="var(--text-muted)" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events..."
                style={{
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  fontSize: '0.84rem',
                  width: '145px',
                }}
              />
            </div>

            {EVENT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  data-mimo-target={cat.id === 'college' ? 'category-filters' : undefined}
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    padding: '0.58rem 1.15rem',
                    borderRadius: '999px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: active
                      ? '1px solid var(--sky)'
                      : '1px solid var(--border-strong)',
                    background: active ? 'var(--grad-brand)' : 'var(--pill-bg)',
                    color: active ? '#ffffff' : 'var(--text-secondary)',
                    boxShadow: active ? '0 8px 20px rgba(249, 115, 22, 0.28)' : 'none',
                  }}
                >
                  {cat.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={onOpenHost}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.58rem 1.15rem',
                borderRadius: '999px',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
                border: '1px solid var(--rose)',
                background: 'rgba(244, 63, 94, 0.1)',
                color: 'var(--rose)',
              }}
            >
              <PlusCircle size={15} />
              <span>Host Event</span>
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {filteredEvents.map((event, idx) => (
            <TiltEventCard key={event.id} event={event} onBook={onBookEvent} isFirst={idx === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
