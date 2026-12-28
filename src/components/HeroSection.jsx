import React from "react";
import { ArrowRight, PlusCircle, Star } from "lucide-react";

export default function HeroSection({ onPulse, onNavigate, onOpenHost }) {
  return (
    <section
      id="hero"
      onClick={onPulse}
      style={{
        paddingTop: "5.5rem",
        paddingBottom: "1.5rem",
        position: "relative",
      }}
    >
      <div className="section-container">
        {/* Aakriti-Inspired Full-Bleed Architectural Event Stage Hero */}
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "relative",
            borderRadius: "26px",
            overflow: "hidden",
            minHeight: "clamp(460px, 72vh, 620px)",
            border: "1px solid var(--border-strong)",
            boxShadow: "var(--shadow-glass)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#0e0f13",
          }}
        >
          {/* Full-Bleed Real Event Photography */}
          <img
            src="./images/hero_showcase.jpg"
            alt="Swastik Events auditorium keynote stage and live audience"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 42%",
              display: "block",
            }}
          />

          {/* Architectural Dark Vignette Gradient for crisp WCAG contrast */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(11,12,16,0.58) 0%, rgba(11,12,16,0.28) 42%, rgba(11,12,16,0.88) 100%)",
            }}
          />

          {/* Top Oversized Translucent Display Wordmark */}
          <div
            style={{
              position: "relative",
              zIndex: 2,
              padding: "2.25rem 2.25rem 0",
              textAlign: "center",
              pointerEvents: "none",
            }}
          >
            <div
              className="font-display"
              style={{
                fontSize: "clamp(2.5rem, 10.5vw, 8.8rem)",
                fontWeight: 800,
                lineHeight: 0.88,
                letterSpacing: "-0.03em",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                userSelect: "none",
              }}
            >
              SWASTIK
            </div>
            <div
              className="font-mono"
              style={{
                marginTop: "0.35rem",
                fontSize: "clamp(0.68rem, 1.3vw, 0.84rem)",
                letterSpacing: "0.28em",
                color: "rgba(255, 255, 255, 0.9)",
                fontWeight: 600,
                textShadow: "0 2px 12px rgba(0, 0, 0, 0.65)",
              }}
            >
              EVENTS &amp; EXPERIENCES PLATFORM
            </div>
          </div>

          {/* Bottom Split: Left Tagline + Pill CTAs / Right Stacked Glass Metrics */}
          <div
            style={{
              position: "relative",
              zIndex: 2,
              padding: "2rem clamp(1.35rem, 3.5vw, 2.5rem)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "2rem",
            }}
          >
            <div style={{ maxWidth: "490px" }}>
              <h1
                className="font-display"
                style={{
                  fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  color: "#ffffff",
                  marginBottom: "0.75rem",
                }}
              >
                Designing Moments.
                <br />
                Powering Every Stage.
              </h1>
              <p
                style={{
                  fontSize: "0.96rem",
                  lineHeight: 1.6,
                  color: "rgba(241, 245, 249, 0.86)",
                  marginBottom: "1.4rem",
                }}
              >
                College fests, corporate summits, cultural evenings, and
                workshops — curated, hosted, and booked cleanly in one place.
              </p>

              {/* Editorial White Pill CTA + Subtle Host Action */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "0.85rem",
                }}
              >
                <button
                  type="button"
                  onClick={() => onNavigate("events")}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.7rem",
                    padding: "0.52rem 0.55rem 0.52rem 1.3rem",
                    borderRadius: "999px",
                    border: "none",
                    background: "#ffffff",
                    color: "#111318",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    cursor: "pointer",
                    boxShadow: "0 10px 26px rgba(0, 0, 0, 0.28)",
                    transition: "transform 0.2s ease",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.transform = "translateY(-2px)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  <span>Explore Events</span>
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      background: "#111318",
                      color: "#ffffff",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <ArrowRight size={15} />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenHost}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    padding: "0.82rem 1.3rem",
                    borderRadius: "999px",
                    border: "1px solid rgba(255, 255, 255, 0.28)",
                    background: "rgba(17, 19, 24, 0.56)",
                    backdropFilter: "blur(12px)",
                    color: "#ffffff",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <PlusCircle size={15} color="#fbbf24" />
                  <span>Host Event</span>
                </button>
              </div>

              <div
                className="font-mono"
                style={{
                  marginTop: "1.5rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  fontSize: "0.72rem",
                  color: "rgba(255, 255, 255, 0.72)",
                  letterSpacing: "0.14em",
                }}
              >
                <span>EST. 2023</span>
                <span
                  style={{
                    width: "40px",
                    height: "1px",
                    background: "rgba(255, 255, 255, 0.35)",
                  }}
                />
                <span>CAMPUS &amp; CORPORATE</span>
              </div>
            </div>

            {/* Right: 3 Stacked Frosted Architectural Stat Cards */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.65rem",
                flex: "1 1 220px",
                maxWidth: "280px",
              }}
            >
              {[
                {
                  val: "42+",
                  label: "Successful Events Delivered",
                  star: false,
                },
                {
                  val: "18,000+",
                  label: "Verified Attendees Hosted",
                  star: false,
                },
                { val: "4.9", label: "Organizer Satisfaction", star: true },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: "0.8rem 1.1rem",
                    borderRadius: "14px",
                    background: "rgba(17, 19, 24, 0.66)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    border: "1px solid rgba(255, 255, 255, 0.18)",
                  }}
                >
                  <div
                    className="font-display"
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 800,
                      color: "#ffffff",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                    }}
                  >
                    <span>{stat.val}</span>
                    {stat.star && (
                      <Star size={16} fill="#f59e0b" color="#f59e0b" />
                    )}
                  </div>
                  <div
                    style={{
                      fontSize: "0.76rem",
                      color: "rgba(226, 232, 240, 0.85)",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
