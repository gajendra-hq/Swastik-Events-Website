import React from "react";
import { Mic2, Sparkles } from "lucide-react";
import { SPEAKERS_DATA } from "../data/eventsData";

export default function SpeakersSection() {
  return (
    <section
      id="speakers"
      style={{ padding: "5.5rem 0", position: "relative" }}
    >
      <div className="section-container">
        <div style={{ marginBottom: "2.5rem", maxWidth: "640px" }}>
          <div
            className="font-mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.78rem",
              color: "var(--sky)",
              letterSpacing: "0.12em",
              marginBottom: "0.65rem",
              fontWeight: 700,
            }}
          >
            <Mic2 size={14} />
            <span>KEYNOTE VISIONARIES</span>
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.05,
            }}
          >
            Speakers &amp; <span className="text-holo">Mentors</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.35rem",
          }}
        >
          {SPEAKERS_DATA.map((sp) => (
            <div
              key={sp.name}
              className="glass-panel"
              style={{
                borderRadius: "22px",
                padding: "1.5rem",
                transition: "transform 0.28s ease, box-shadow 0.28s ease",
                cursor: "default",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = `0 22px 45px rgba(15, 23, 42, 0.1), 0 0 24px ${sp.accent}20`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 18px 45px rgba(15, 23, 42, 0.06)";
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  marginBottom: "1.1rem",
                }}
              >
                <div
                  className="font-display"
                  style={{
                    width: "54px",
                    height: "54px",
                    borderRadius: "16px",
                    background: `linear-gradient(135deg, ${sp.accent}, #ffffff)`,
                    border: `2px solid ${sp.accent}44`,
                    display: "grid",
                    placeItems: "center",
                    fontSize: "1.15rem",
                    fontWeight: 800,
                    color: "#0f172a",
                    flexShrink: 0,
                  }}
                >
                  {sp.initials}
                </div>
                <div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: "1.12rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                    }}
                  >
                    {sp.name}
                  </h3>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: sp.accent,
                      fontWeight: 600,
                    }}
                  >
                    {sp.role}
                  </div>
                  <div
                    style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}
                  >
                    {sp.org}
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: "0.75rem 0.9rem",
                  borderRadius: "12px",
                  background: `${sp.accent}10`,
                  border: `1px solid ${sp.accent}28`,
                  fontSize: "0.82rem",
                  color: "var(--text-primary)",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.45rem",
                }}
              >
                <Sparkles
                  size={14}
                  color={sp.accent}
                  style={{ marginTop: "2px", flexShrink: 0 }}
                />
                <span>{sp.topic}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
