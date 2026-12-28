import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  GraduationCap,
  Briefcase,
  Music,
  Wrench,
  Gamepad2,
  PlusCircle,
  ShieldCheck,
  QrCode,
  Sparkles,
  MapPin,
  Clock,
} from "lucide-react";
import { INITIAL_EVENTS_DATA } from "../data/eventsData";

function getCountdownParts(targetTimestamp) {
  const diff = Math.max(0, targetTimestamp - Date.now());
  const days = Math.floor(diff / 86400000);
  const hrs = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return [
    { label: "DAYS", val: String(days).padStart(2, "0") },
    { label: "HRS", val: String(hrs).padStart(2, "0") },
    { label: "MIN", val: String(mins).padStart(2, "0") },
    { label: "SEC", val: String(secs).padStart(2, "0") },
  ];
}

// Target flagship kickoff 18 days from mount for consistent live ticking demo
const FLAGSHIP_TARGET = Date.now() + 18 * 86400000 + 6 * 3600000;

export default function HomeEditorialShowcase({
  onNavigate,
  onSelectCategory,
  onOpenHost,
  onBookFeatured,
}) {
  const [countdown, setCountdown] = useState(() =>
    getCountdownParts(FLAGSHIP_TARGET),
  );
  const flagshipEvent = INITIAL_EVENTS_DATA[0];

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(getCountdownParts(FLAGSHIP_TARGET));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const formatCards = [
    {
      id: "college",
      icon: GraduationCap,
      title: "College Fests",
      desc: "Hackathons, symposiums, and inter-campus innovation sprints.",
      action: () => onSelectCategory("college"),
    },
    {
      id: "corporate",
      icon: Briefcase,
      title: "Corporate Summits",
      desc: "Executive keynotes, founder mixers, and leadership panels.",
      action: () => onSelectCategory("corporate"),
    },
    {
      id: "music",
      icon: Music,
      title: "Cultural & Live",
      desc: "Amphitheater concerts, annual cultural nights, and talent shows.",
      action: () => onSelectCategory("music"),
    },
    {
      id: "workshops",
      icon: Wrench,
      title: "Workshops & Labs",
      desc: "Hands-on technical cohorts, UI/UX labs, and certified sessions.",
      action: () => onSelectCategory("workshops"),
    },
    {
      id: "esports",
      icon: Gamepad2,
      title: "Esports Arena",
      desc: "Bracketed LAN championships with live arena screens & casters.",
      action: () => onSelectCategory("esports"),
    },
    {
      id: "host",
      icon: PlusCircle,
      title: "Host Your Event",
      desc: "Publish any campus or corporate gathering live in under a minute.",
      action: onOpenHost,
    },
  ];

  return (
    <>
      {/* 1. Aakriti-Inspired Editorial About Split */}
      <section style={{ padding: "2.75rem 0", position: "relative" }}>
        <div className="section-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
              gap: "3rem",
              alignItems: "center",
            }}
          >
            {/* Left Copy & 3 Value Pillars */}
            <div>
              <div
                className="font-mono"
                style={{
                  fontSize: "0.76rem",
                  color: "var(--sky)",
                  letterSpacing: "0.14em",
                  fontWeight: 700,
                  marginBottom: "0.55rem",
                }}
              >
                ABOUT SWASTIK
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(1.85rem, 3vw, 2.5rem)",
                  fontWeight: 800,
                  lineHeight: 1.12,
                  color: "var(--text-primary)",
                  marginBottom: "1rem",
                }}
              >
                Built for Organizers.
                <br />
                Crafted for Attendees.
              </h2>
              <p
                style={{
                  fontSize: "0.96rem",
                  lineHeight: 1.7,
                  color: "var(--text-secondary)",
                  marginBottom: "1.75rem",
                }}
              >
                Swastik Events powers campus festivals, corporate summits, and
                community gatherings with clean event discovery, live seat
                tracking, promo ticketing, and instant downloadable QR E-Passes.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: "1.1rem",
                  marginBottom: "1.75rem",
                }}
              >
                {[
                  {
                    icon: Sparkles,
                    title: "Curated Discovery",
                    sub: "Category & price filters",
                  },
                  {
                    icon: QrCode,
                    title: "Instant QR E-Pass",
                    sub: ".PNG badge + .ICS sync",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Organizer Ready",
                    sub: "Launch events in 60s",
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title}>
                      <Icon
                        size={20}
                        color="var(--sky)"
                        style={{ marginBottom: "0.45rem" }}
                      />
                      <div
                        style={{
                          fontSize: "0.9rem",
                          fontWeight: 700,
                          color: "var(--text-primary)",
                        }}
                      >
                        {pillar.title}
                      </div>
                      <div
                        style={{
                          fontSize: "0.78rem",
                          color: "var(--text-muted)",
                          marginTop: "0.15rem",
                        }}
                      >
                        {pillar.sub}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onNavigate("about")}
                className="btn-ghost"
                style={{ padding: "0.62rem 1.25rem", fontSize: "0.86rem" }}
              >
                <span>Conducted Work &amp; Reviews</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Right Framed Photo with Clean Track Record Bar Underneath (Zero Overlap) */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.9rem",
              }}
            >
              <div
                className="glass-panel"
                style={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  border: "1px solid var(--border-strong)",
                }}
              >
                <img
                  src="./images/corporate.jpg"
                  alt="Swastik Events corporate leadership summit"
                  style={{
                    width: "100%",
                    height: "330px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>

              <div
                className="glass-panel-strong"
                style={{
                  borderRadius: "18px",
                  padding: "1rem 1.35rem",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                }}
              >
                <div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "0.7rem",
                      color: "var(--sky)",
                      fontWeight: 700,
                    }}
                  >
                    TRACK RECORD
                  </div>
                  <div
                    className="font-display"
                    style={{
                      fontSize: "1.35rem",
                      fontWeight: 800,
                      color: "var(--text-primary)",
                    }}
                  >
                    28+ Campuses &amp; Corporate Partners
                  </div>
                </div>
                <div
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--text-secondary)",
                  }}
                >
                  Verified event delivery since 2023
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Aakriti-Inspired 6-Column Event Format Strip (Full-Width Contrast Band) */}
      <section
        style={{
          padding: "2.75rem 0",
          position: "relative",
          background: "var(--bg-subtle)",
          borderTop: "1px solid var(--border-glass)",
          borderBottom: "1px solid var(--border-glass)",
        }}
      >
        <div className="section-container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "1rem",
              marginBottom: "1.75rem",
            }}
          >
            <div>
              <div
                className="font-mono"
                style={{
                  fontSize: "0.76rem",
                  color: "var(--indigo)",
                  letterSpacing: "0.14em",
                  fontWeight: 700,
                  marginBottom: "0.45rem",
                }}
              >
                EVENT CATEGORIES
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(1.65rem, 2.6vw, 2.15rem)",
                  fontWeight: 800,
                  color: "var(--text-primary)",
                }}
              >
                Complete solutions for every format.
              </h2>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
              gap: "1rem",
            }}
          >
            {formatCards.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={card.action}
                  className="glass-panel editorial-card"
                  style={{
                    borderRadius: "18px",
                    padding: "1.25rem 1.15rem",
                    textAlign: "left",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "1.1rem",
                  }}
                >
                  <div>
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "11px",
                        background: "var(--bg-subtle)",
                        border: "1px solid var(--border-glass)",
                        display: "grid",
                        placeItems: "center",
                        marginBottom: "0.9rem",
                      }}
                    >
                      <Icon size={18} color="var(--sky)" />
                    </div>
                    <h3
                      className="font-display"
                      style={{
                        fontSize: "1rem",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                        marginBottom: "0.4rem",
                      }}
                    >
                      {card.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.8rem",
                        lineHeight: 1.5,
                        color: "var(--text-secondary)",
                      }}
                    >
                      {card.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      border: "1px solid var(--border-strong)",
                      display: "grid",
                      placeItems: "center",
                      color: "var(--text-primary)",
                    }}
                  >
                    <ArrowRight size={13} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Flagship Event Spotlight + Conferio-Style Live Countdown */}
      <section style={{ padding: "2.75rem 0", position: "relative" }}>
        <div className="section-container">
          <div
            className="glass-panel-strong"
            style={{
              borderRadius: "26px",
              padding: "clamp(1.5rem, 3.5vw, 2.4rem)",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(290px, 100%), 1fr))",
              gap: "2.25rem",
              alignItems: "center",
            }}
          >
            <div>
              <div
                className="font-mono"
                style={{
                  fontSize: "0.75rem",
                  color: "var(--sky)",
                  letterSpacing: "0.12em",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                FEATURED UPCOMING FLAGSHIP
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)",
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: "var(--text-primary)",
                  marginBottom: "0.75rem",
                }}
              >
                {flagshipEvent.title}
              </h2>
              <p
                style={{
                  fontSize: "0.94rem",
                  lineHeight: 1.65,
                  color: "var(--text-secondary)",
                  marginBottom: "1.25rem",
                }}
              >
                {flagshipEvent.description}
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1.1rem",
                  fontSize: "0.84rem",
                  color: "var(--text-secondary)",
                  marginBottom: "1.5rem",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.38rem",
                  }}
                >
                  <MapPin size={14} color="var(--indigo)" />{" "}
                  {flagshipEvent.venue}
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.38rem",
                  }}
                >
                  <Clock size={14} color="var(--sky)" /> {flagshipEvent.date}
                </span>
              </div>

              {/* 4-Box Live Countdown Clock */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, minmax(60px, 1fr))",
                  gap: "0.65rem",
                  maxWidth: "380px",
                  marginBottom: "1.6rem",
                }}
              >
                {countdown.map((box) => (
                  <div
                    key={box.label}
                    style={{
                      borderRadius: "14px",
                      padding: "0.7rem 0.5rem",
                      textAlign: "center",
                      background: "var(--bg-subtle)",
                      border: "1px solid var(--border-strong)",
                    }}
                  >
                    <div
                      className="font-display"
                      style={{
                        fontSize: "1.35rem",
                        fontWeight: 800,
                        color: "var(--text-primary)",
                        lineHeight: 1.1,
                      }}
                    >
                      {box.val}
                    </div>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: "0.66rem",
                        color: "var(--text-muted)",
                        marginTop: "0.2rem",
                      }}
                    >
                      {box.label}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onBookFeatured(flagshipEvent)}
                className="btn-primary"
              >
                <span>Reserve Flagship Seat • ₹{flagshipEvent.price}</span>
                <ArrowRight size={16} />
              </button>
            </div>

            <div
              className="editorial-card"
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid var(--border-strong)",
                height: "330px",
              }}
            >
              <img
                src={flagshipEvent.image}
                alt={flagshipEvent.title}
                className="editorial-card-img"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
