import React from "react";
import {
  Sparkles,
  PlusCircle,
  Compass,
  QrCode,
  ArrowUpRight,
} from "lucide-react";
import SpeakersSection from "./SpeakersSection";
import PortfolioSection from "./PortfolioSection";
import TestimonialsSection from "./TestimonialsSection";

export default function AboutSection({ onNavigate, onOpenHost }) {
  return (
    <section
      id="about"
      style={{ padding: "3.25rem 0 1.5rem", position: "relative" }}
    >
      <div className="section-container">
        <div style={{ maxWidth: "720px", marginBottom: "2.5rem" }}>
          <div
            className="font-mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.78rem",
              color: "var(--rose)",
              letterSpacing: "0.12em",
              marginBottom: "0.65rem",
              fontWeight: 700,
            }}
          >
            <Sparkles size={14} />
            <span>ABOUT SWASTIK EVENTS</span>
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(1.75rem, 2.8vw, 2.35rem)",
              fontWeight: 800,
              lineHeight: 1.12,
              color: "var(--text-primary)",
              marginBottom: "0.9rem",
            }}
          >
            Conducted Events &amp;{" "}
            <span className="text-holo">Core Features</span>
          </h2>
          <p
            style={{
              fontSize: "1.02rem",
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              marginBottom: "1.5rem",
            }}
          >
            Swastik Events helps colleges, student clubs, and corporate teams
            organize, showcase, and manage live experiences — giving attendees
            clear event discovery, instant QR passes, and one-click calendar
            sync.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem" }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigate && onNavigate("events")}
            >
              <span>Browse Live Events</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onOpenHost && onOpenHost()}
            >
              <PlusCircle size={16} color="var(--indigo)" />
              <span>Host an Event</span>
            </button>
          </div>
        </div>

        {/* Track Record Metrics */}
        <div
          className="glass-panel"
          style={{
            borderRadius: "20px",
            padding: "1.4rem 1.75rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "1.25rem",
            marginBottom: "2.75rem",
          }}
        >
          {[
            { val: "42+", label: "Events Conducted" },
            { val: "18,000+", label: "Attendees Hosted" },
            { val: "28+", label: "Campus & Corp Partners" },
            { val: "Instant", label: "QR E-Pass & ICS Export" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                className="font-display"
                style={{
                  fontSize: "1.55rem",
                  fontWeight: 800,
                  color: "var(--text-primary)",
                }}
              >
                {stat.val}
              </div>
              <div
                style={{
                  fontSize: "0.84rem",
                  color: "var(--text-secondary)",
                  marginTop: "0.15rem",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* 3 Clear Platform Capabilities */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.35rem",
            marginBottom: "1.5rem",
          }}
        >
          {[
            {
              icon: PlusCircle,
              title: "Publish Events in 60s",
              desc: "Create custom college fests, corporate summits, workshops, or cultural nights with real-time seat tracking.",
              color: "var(--sky)",
            },
            {
              icon: Compass,
              title: "Clear Category Discovery",
              desc: "Filter by category, sort by date or price, bookmark favorites, and inspect highlights before booking.",
              color: "var(--rose)",
            },
            {
              icon: QrCode,
              title: "Verified E-Pass & Wallet",
              desc: "Apply student discount codes, download .PNG passes, add .ICS calendar events, and access passes anytime.",
              color: "var(--indigo)",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="glass-panel"
                style={{ borderRadius: "22px", padding: "1.6rem" }}
              >
                <Icon
                  size={24}
                  color={item.color}
                  style={{ marginBottom: "0.85rem" }}
                />
                <h3
                  className="font-display"
                  style={{
                    fontSize: "1.16rem",
                    fontWeight: 700,
                    marginBottom: "0.5rem",
                    color: "var(--text-primary)",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    lineHeight: 1.6,
                    color: "var(--text-secondary)",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Conducted Events Showcase, Community Reviews & Speakers */}
      <PortfolioSection onNavigate={onNavigate} embedded />
      <TestimonialsSection />
      <SpeakersSection />
    </section>
  );
}
