import React, { useState } from "react";
import {
  PlusCircle,
  Search,
  Users,
  Tag,
  QrCode,
  Wallet,
  ArrowUpRight,
  Layers,
} from "lucide-react";

const PLATFORM_FEATURES = [
  {
    id: "host-60s",
    audience: "organizers",
    badge: "FOR ORGANIZERS",
    icon: PlusCircle,
    title: "Host Any Event in 60s",
    desc: "Publish college fests, corporate summits, workshops, or cultural nights with custom pricing, venue, and organizer attribution.",
    highlights: ["Live instantly", "Custom categories", "Delete control"],
    actionLabel: "Open Host Modal",
    actionType: "host",
    color: "var(--indigo)",
  },
  {
    id: "smart-discovery",
    audience: "attendees",
    badge: "FOR ATTENDEES",
    icon: Search,
    title: "Smart Discovery & Bookmarks",
    desc: "Filter across 6 categories, search by event title or venue in real time, sort by seat urgency, and bookmark favorites.",
    highlights: ["Live search", "4 sort modes", "Saved list"],
    actionLabel: "Browse Events",
    actionType: "events",
    color: "var(--sky)",
  },
  {
    id: "live-capacity",
    audience: "organizers",
    badge: "FOR ORGANIZERS",
    icon: Users,
    title: "Real-Time Seat Tracking",
    desc: "Visual progress bars show exact remaining seats and fill percentage, automatically updating whenever a pass is booked.",
    highlights: ["Auto seat sync", "Sold-out guard", "Clear capacity"],
    actionLabel: "Inspect Live Seats",
    actionType: "events",
    color: "var(--emerald)",
  },
  {
    id: "promo-engine",
    audience: "attendees",
    badge: "FOR ATTENDEES",
    icon: Tag,
    title: "Student Promo Code Engine",
    desc: "Built-in discount codes like STUDENT50 (50% off) and SWASTIK20 (20% off) calculate instant savings right at checkout.",
    highlights: ["STUDENT50", "SWASTIK20", "Instant discount"],
    actionLabel: "Try Registration",
    actionType: "registration",
    color: "var(--rose)",
  },
  {
    id: "epass-ics",
    audience: "attendees",
    badge: "FOR ATTENDEES",
    icon: QrCode,
    title: "PNG E-Pass & Calendar Sync",
    desc: "Generate verified SWK-27 pass IDs, download crisp .PNG E-Pass cards, and add events to calendars with .ICS files.",
    highlights: [".PNG ticket", ".ICS export", "Unique Pass ID"],
    actionLabel: "Generate E-Pass",
    actionType: "registration",
    color: "var(--indigo)",
  },
  {
    id: "wallet-theme",
    audience: "organizers",
    badge: "PLATFORM CORE",
    icon: Wallet,
    title: "Pass Wallet & OS Dark/Light",
    desc: "All booked passes stay saved inside your persistent My Passes wallet across sessions with automatic OS Light & Dark themes.",
    highlights: ["My Passes wallet", "LocalStorage sync", "Dual theme"],
    actionLabel: "Open Pass Wallet",
    actionType: "passes",
    color: "var(--sky)",
  },
];

const FILTER_TABS = [
  { id: "all", label: "All Features (6)" },
  { id: "attendees", label: "For Attendees" },
  { id: "organizers", label: "For Organizers" },
];

export default function FeaturesSection({
  onNavigate,
  onOpenHost,
  onOpenPasses,
}) {
  const [activeTab, setActiveTab] = useState("all");

  const visibleFeatures =
    activeTab === "all"
      ? PLATFORM_FEATURES
      : PLATFORM_FEATURES.filter((f) => f.audience === activeTab);

  const handleAction = (type) => {
    if (type === "host" && onOpenHost) {
      onOpenHost();
    } else if (type === "passes" && onOpenPasses) {
      onOpenPasses();
    } else if (onNavigate) {
      onNavigate(type);
    }
  };

  return (
    <section
      id="features"
      style={{
        padding: "3rem 0",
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
            gap: "1.25rem",
            marginBottom: "2rem",
          }}
        >
          <div style={{ maxWidth: "640px" }}>
            <div
              className="font-mono"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.76rem",
                color: "var(--indigo)",
                letterSpacing: "0.12em",
                fontWeight: 700,
                marginBottom: "0.5rem",
              }}
            >
              <Layers size={14} />
              <span>KEY PLATFORM FEATURES</span>
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(1.75rem, 2.8vw, 2.35rem)",
                fontWeight: 800,
                lineHeight: 1.12,
                color: "var(--text-primary)",
              }}
            >
              Built to{" "}
              <span className="text-holo">Host, Discover &amp; Check In</span>
            </h2>
          </div>

          {/* Interactive Audience Filter Pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: "0.48rem 0.95rem",
                    borderRadius: "999px",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    border: active
                      ? "1px solid var(--indigo)"
                      : "1px solid var(--border-strong)",
                    background: active
                      ? "var(--grad-brand)"
                      : "var(--bg-surface)",
                    color: active ? "#ffffff" : "var(--text-secondary)",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(360px, 100%), 1fr))",
            gap: "1.25rem",
          }}
        >
          {visibleFeatures.map((feat) => {
            const Icon = feat.icon;
            return (
              <article
                key={feat.id}
                className="glass-panel editorial-card"
                style={{
                  borderRadius: "20px",
                  padding: "1.55rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "1.15rem",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <div
                      style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "13px",
                        background: "var(--pill-bg)",
                        border: "1px solid var(--border-glass)",
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <Icon size={20} color={feat.color} />
                    </div>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        color: "var(--text-muted)",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {feat.badge}
                    </span>
                  </div>

                  <h3
                    className="font-display"
                    style={{
                      fontSize: "1.14rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginBottom: "0.45rem",
                    }}
                  >
                    {feat.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      lineHeight: 1.6,
                      color: "var(--text-secondary)",
                      marginBottom: "0.95rem",
                    }}
                  >
                    {feat.desc}
                  </p>

                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}
                  >
                    {feat.highlights.map((chip) => (
                      <span
                        key={chip}
                        className="font-mono"
                        style={{
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          padding: "0.22rem 0.55rem",
                          borderRadius: "999px",
                          background: "var(--pill-bg)",
                          border: "1px solid var(--border-glass)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAction(feat.actionType)}
                  style={{
                    background: "none",
                    border: "none",
                    padding: "0.2rem 0 0",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    color: feat.color,
                    cursor: "pointer",
                    alignSelf: "flex-start",
                  }}
                >
                  <span>{feat.actionLabel}</span>
                  <ArrowUpRight size={15} />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
