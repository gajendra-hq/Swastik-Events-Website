import React, { useState } from "react";
import { CalendarDays, Bookmark, MapPin, User } from "lucide-react";
import { SCHEDULE_DAYS } from "../data/eventsData";
import { soundEngine } from "../utils/soundEngine";

export default function ScheduleSection({ savedSessions, onToggleSave }) {
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const currentDay = SCHEDULE_DAYS[activeDayIdx];

  return (
    <section id="schedule" style={{ padding: "6rem 0", position: "relative" }}>
      <div className="section-container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "1.5rem",
            marginBottom: "2.5rem",
          }}
        >
          <div>
            <div
              className="font-mono"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.78rem",
                color: "var(--indigo)",
                letterSpacing: "0.12em",
                marginBottom: "0.65rem",
                fontWeight: 700,
              }}
            >
              <CalendarDays size={14} />
              <span>3-DAY TIMELINE</span>
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                fontWeight: 800,
                lineHeight: 1.05,
              }}
            >
              Summit <span className="text-holo">Schedule</span>
            </h2>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
            {SCHEDULE_DAYS.map((d, idx) => {
              const active = idx === activeDayIdx;
              return (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveDayIdx(idx);
                  }}
                  style={{
                    padding: "0.65rem 1.25rem",
                    borderRadius: "14px",
                    border: active
                      ? "1px solid var(--sky)"
                      : "1px solid var(--border-strong)",
                    background: active ? "var(--grad-brand)" : "var(--pill-bg)",
                    color: active ? "#ffffff" : "var(--text-secondary)",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.2s ease",
                    boxShadow: active
                      ? "0 10px 24px rgba(79, 70, 229, 0.25)"
                      : "none",
                  }}
                >
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "0.72rem",
                      color: active ? "#e0e7ff" : "var(--text-muted)",
                      fontWeight: 700,
                    }}
                  >
                    {d.day}
                  </div>
                  <div style={{ fontSize: "0.88rem", fontWeight: 600 }}>
                    {d.date}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className="glass-panel"
          style={{
            borderRadius: "18px",
            padding: "1rem 1.4rem",
            marginBottom: "1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <span
              className="font-mono"
              style={{
                fontSize: "0.74rem",
                color: "var(--indigo)",
                fontWeight: 700,
              }}
            >
              THEME //{" "}
            </span>
            <span
              className="font-display"
              style={{
                fontSize: "1.1rem",
                fontWeight: 700,
                color: "var(--text-primary)",
              }}
            >
              {currentDay.theme}
            </span>
          </div>
          <span
            className="font-mono"
            style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}
          >
            Click bookmark to build your personal itinerary
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {currentDay.sessions.map((session) => {
            const sessionKey = `${currentDay.day}-${session.title}`;
            const isSaved = savedSessions.includes(sessionKey);

            return (
              <div
                key={sessionKey}
                className="glass-panel"
                onMouseEnter={() => soundEngine.playHover()}
                style={{
                  borderRadius: "20px",
                  padding: "1.35rem 1.5rem",
                  display: "grid",
                  gridTemplateColumns: "minmax(110px, 140px) 1fr auto",
                  alignItems: "center",
                  gap: "1.25rem",
                  borderLeft: `4px solid ${session.color}`,
                }}
              >
                <div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                    }}
                  >
                    {session.time}
                  </div>
                  <span
                    className="font-mono"
                    style={{
                      display: "inline-block",
                      marginTop: "0.35rem",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      padding: "0.2rem 0.55rem",
                      borderRadius: "999px",
                      background: `${session.color}18`,
                      color: session.color,
                    }}
                  >
                    {session.tag.toUpperCase()}
                  </span>
                </div>

                <div>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: "1.18rem",
                      fontWeight: 700,
                      marginBottom: "0.45rem",
                      color: "var(--text-primary)",
                    }}
                  >
                    {session.title}
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "1.1rem",
                      fontSize: "0.84rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                      }}
                    >
                      <MapPin size={14} color={session.color} /> {session.stage}
                    </span>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                      }}
                    >
                      <User size={14} color={session.color} /> {session.speaker}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onToggleSave(sessionKey);
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    padding: "0.6rem 1rem",
                    borderRadius: "999px",
                    border: isSaved
                      ? `1px solid ${session.color}`
                      : "1px solid var(--border-strong)",
                    background: isSaved
                      ? `${session.color}22`
                      : "var(--pill-bg)",
                    color: isSaved ? session.color : "var(--text-secondary)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  <Bookmark
                    size={14}
                    fill={isSaved ? session.color : "none"}
                    color={isSaved ? session.color : "currentColor"}
                  />
                  <span>{isSaved ? "Saved" : "Save"}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 720px) {
          #schedule .glass-panel[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
