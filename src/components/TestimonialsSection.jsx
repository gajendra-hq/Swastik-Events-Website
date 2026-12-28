import React, { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Rohan Verma",
    role: "Cultural Secretary, Campus TechFest",
    initials: "RV",
    quote:
      "Swastik Events made our 36-hour hackathon and cultural evening registrations effortless. Students loved the clean event discovery and instant downloadable QR E-Pass!",
    rating: "5.0",
    accent: "var(--sky)",
  },
  {
    name: "Priya Nair",
    role: "Events Lead, Apex Corporate Forum",
    initials: "PN",
    quote:
      "Publishing our executive summit took less than two minutes. The clean Light & Dark themes, calendar sync, and promo checkout made registration seamless for 1,100 guests.",
    rating: "4.9",
    accent: "var(--rose)",
  },
  {
    name: "Kabir Sharma",
    role: "Esports Captain & Attendee",
    initials: "KS",
    quote:
      "From booking our 5v5 LAN squad pass with STUDENT50 to keeping tickets safe inside the My Passes wallet, everything works smoothly even on regular campus Wi-Fi.",
    rating: "4.9",
    accent: "var(--indigo)",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const prev = () =>
    setActiveIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActiveIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      id="testimonials"
      style={{ padding: "2.5rem 0 3rem", position: "relative" }}
    >
      <div className="section-container">
        <div
          className="glass-panel-strong"
          style={{
            borderRadius: "26px",
            padding: "clamp(1.6rem, 3.5vw, 2.6rem)",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "2.25rem",
            alignItems: "center",
          }}
        >
          {/* Left: Heading + Prev/Next Controls */}
          <div>
            <div
              className="font-mono"
              style={{
                fontSize: "0.76rem",
                color: "var(--sky)",
                letterSpacing: "0.12em",
                fontWeight: 700,
                marginBottom: "0.55rem",
              }}
            >
              CLIENTS &amp; CAMPUSES LOVE OUR WORK
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(1.7rem, 2.7vw, 2.3rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                color: "var(--text-primary)",
                marginBottom: "0.85rem",
              }}
            >
              Trusted by Organizers &amp; Attendees Alike.
            </h2>
            <p
              style={{
                fontSize: "0.92rem",
                color: "var(--text-secondary)",
                marginBottom: "1.5rem",
                lineHeight: 1.6,
              }}
            >
              Verified feedback from student councils, corporate event teams,
              and participants across our conducted events.
            </p>

            <div
              style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}
            >
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="btn-ghost"
                style={{
                  width: "40px",
                  height: "40px",
                  padding: 0,
                  borderRadius: "50%",
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="btn-ghost"
                style={{
                  width: "40px",
                  height: "40px",
                  padding: 0,
                  borderRadius: "50%",
                }}
              >
                <ChevronRight size={18} />
              </button>
              <span
                className="font-mono"
                style={{
                  fontSize: "0.78rem",
                  color: "var(--text-muted)",
                  marginLeft: "0.4rem",
                }}
              >
                0{activeIndex + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>
          </div>

          {/* Right: Active Review Card */}
          <article
            className="glass-panel"
            style={{
              borderRadius: "20px",
              padding: "1.75rem",
              background: "var(--bg-subtle)",
              border: "1px solid var(--border-strong)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "1rem",
              }}
            >
              <Quote size={26} color={current.accent} />
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.3rem",
                }}
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={14} fill="#f59e0b" color="#f59e0b" />
                ))}
                <span
                  className="font-mono"
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    marginLeft: "0.3rem",
                  }}
                >
                  {current.rating}
                </span>
              </div>
            </div>

            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.7,
                color: "var(--text-primary)",
                marginBottom: "1.35rem",
                fontWeight: 500,
              }}
            >
              “{current.quote}”
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.85rem",
                paddingTop: "1rem",
                borderTop: "1px solid var(--border-glass)",
              }}
            >
              <div
                className="font-display"
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "var(--grad-brand)",
                  color: "#ffffff",
                  fontWeight: 800,
                  fontSize: "0.9rem",
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                }}
              >
                {current.initials}
              </div>
              <div>
                <div
                  className="font-display"
                  style={{
                    fontSize: "0.98rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                  }}
                >
                  {current.name}
                </div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  {current.role}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
