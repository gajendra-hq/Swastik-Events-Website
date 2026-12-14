import React from 'react';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Rohan Verma',
    role: 'Cultural Secretary, TechFest',
    quote:
      'Swastik Events made our 36-hour hackathon and DJ Night registrations effortless. Students loved the 3D venue preview and instant PNG E-Pass!',
    rating: 5,
    accent: 'var(--sky)',
  },
  {
    name: 'Priya Nair',
    role: 'Events Lead, Horizon Corp',
    quote:
      'Hosting our corporate AI summit took less than two minutes. The clean dark & light themes and live search made it super easy for guests to join.',
    rating: 5,
    accent: 'var(--rose)',
  },
  {
    name: 'Kabir Sharma',
    role: 'Esports Captain & Attendee',
    quote:
      'From Protocol Zero Valorant LAN to customizing my 3D Holo-Pass, the whole experience feels smooth even on regular college Wi-Fi.',
    rating: 5,
    accent: 'var(--indigo)',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" style={{ padding: '2rem 0 5rem', position: 'relative' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
          <div
            className="font-mono"
            style={{
              fontSize: '0.76rem',
              color: 'var(--rose)',
              letterSpacing: '0.12em',
              fontWeight: 700,
              marginBottom: '0.5rem',
            }}
          >
            COMMUNITY VOICES
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
            }}
          >
            Loved by <span className="text-holo">Hosts &amp; Attendees</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '1.35rem',
          }}
        >
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="glass-panel"
              style={{
                borderRadius: '22px',
                padding: '1.65rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
                transition: 'transform 0.25s ease',
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-4px)')}
              onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', gap: '0.22rem' }}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} size={15} fill="#f97316" color="#f97316" />
                    ))}
                  </div>
                  <Quote size={18} color={item.accent} style={{ opacity: 0.7 }} />
                </div>
                <p style={{ fontSize: '0.94rem', lineHeight: 1.65, color: 'var(--text-secondary)' }}>
                  “{item.quote}”
                </p>
              </div>

              <div style={{ paddingTop: '0.85rem', borderTop: '1px solid var(--border-glass)' }}>
                <div className="font-display" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {item.name}
                </div>
                <div style={{ fontSize: '0.8rem', color: item.accent, fontWeight: 600, marginTop: '0.15rem' }}>
                  {item.role}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
