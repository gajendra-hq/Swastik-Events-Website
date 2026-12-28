import React, { useState } from "react";
import { Award, MapPin, Users, X, ArrowUpRight, Star } from "lucide-react";
import { PAST_PRODUCTIONS } from "../data/eventsData";

export default function PortfolioSection({ onNavigate, embedded = false }) {
  const [selectedWork, setSelectedWork] = useState(null);

  return (
    <section
      id="past-work"
      style={{ padding: "2.75rem 0", position: "relative" }}
    >
      <div className="section-container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "1.25rem",
            marginBottom: "2.25rem",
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
                color: "var(--sky)",
                letterSpacing: "0.1em",
                fontWeight: 700,
                marginBottom: "0.5rem",
              }}
            >
              <Award size={14} />
              <span>OUR PAST PRODUCTIONS</span>
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(1.75rem, 2.8vw, 2.35rem)",
                fontWeight: 800,
                color: "var(--text-primary)",
              }}
            >
              Events We’ve <span className="text-holo">Brought to Life</span>
            </h2>
          </div>

          {!embedded && (
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onNavigate && onNavigate("about")}
              style={{ padding: "0.62rem 1.2rem", fontSize: "0.86rem" }}
            >
              <span>About &amp; Features</span>
              <ArrowUpRight size={15} />
            </button>
          )}
        </div>

        {/* Visual-First Bento Gallery */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(360px, 100%), 1fr))",
            gap: "1.35rem",
          }}
        >
          {PAST_PRODUCTIONS.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelectedWork(item)}
              className="glass-panel editorial-card"
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                cursor: "pointer",
                gridColumn: "span 1",
              }}
            >
              <div
                style={{
                  position: "relative",
                  height: "210px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="editorial-card-img"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, transparent 40%, rgba(11,12,16,0.75) 100%)",
                  }}
                />
                <span
                  className="font-mono"
                  style={{
                    position: "absolute",
                    top: "0.75rem",
                    left: "0.75rem",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    padding: "0.26rem 0.7rem",
                    borderRadius: "999px",
                    background: "rgba(255, 255, 255, 0.94)",
                    color: "#111827",
                  }}
                >
                  {item.category}
                </span>
                <span
                  className="font-mono"
                  style={{
                    position: "absolute",
                    bottom: "0.7rem",
                    right: "0.75rem",
                    fontSize: "0.76rem",
                    fontWeight: 700,
                    color: "#ffffff",
                  }}
                >
                  {item.year}
                </span>
              </div>

              <div style={{ padding: "1.2rem 1.3rem" }}>
                <h3
                  className="font-display"
                  style={{
                    fontSize: "1.14rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {item.title}
                </h3>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "0.9rem",
                    fontSize: "0.82rem",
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
                    <MapPin size={13} color="var(--indigo)" /> {item.location}
                  </span>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                    }}
                  >
                    <Users size={13} color="var(--sky)" /> {item.attendance}
                  </span>
                  {item.rating && (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.25rem",
                        fontWeight: 700,
                        color: "var(--text-primary)",
                      }}
                    >
                      <Star size={13} fill="#f59e0b" color="#f59e0b" />{" "}
                      {item.rating}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Lightbox Modal */}
      {selectedWork && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedWork(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 110,
            background: "rgba(11, 12, 16, 0.72)",
            backdropFilter: "blur(10px)",
            display: "grid",
            placeItems: "center",
            padding: "1rem",
          }}
        >
          <div
            className="glass-panel-strong"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(580px, 100%)",
              borderRadius: "24px",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <button
              type="button"
              onClick={() => setSelectedWork(null)}
              aria-label="Close case study"
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                zIndex: 3,
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "none",
                background: "rgba(11, 12, 16, 0.75)",
                color: "#ffffff",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>
            <img
              src={selectedWork.image}
              alt={selectedWork.title}
              style={{
                width: "100%",
                height: "260px",
                objectFit: "cover",
                display: "block",
              }}
            />
            <div style={{ padding: "1.6rem" }}>
              <div
                className="font-mono"
                style={{
                  fontSize: "0.76rem",
                  color: "var(--sky)",
                  fontWeight: 700,
                  marginBottom: "0.4rem",
                }}
              >
                {selectedWork.category} • {selectedWork.year}
              </div>
              <h3
                className="font-display"
                style={{
                  fontSize: "1.45rem",
                  fontWeight: 800,
                  color: "var(--text-primary)",
                  marginBottom: "0.65rem",
                }}
              >
                {selectedWork.title}
              </h3>
              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                  color: "var(--text-secondary)",
                  marginBottom: "1rem",
                }}
              >
                {selectedWork.summary}
              </p>
              {selectedWork.review && (
                <div
                  style={{
                    padding: "0.95rem 1.05rem",
                    borderRadius: "14px",
                    background: "var(--bg-subtle)",
                    border: "1px solid var(--border-glass)",
                    marginBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      marginBottom: "0.35rem",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                    }}
                  >
                    <Star size={13} fill="#f59e0b" color="#f59e0b" />
                    <span>
                      {selectedWork.rating || "4.9"} / 5 Verified Organizer
                      Review
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      lineHeight: 1.55,
                      color: "var(--text-secondary)",
                      marginBottom: "0.35rem",
                    }}
                  >
                    “{selectedWork.review}”
                  </p>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                    }}
                  >
                    {selectedWork.reviewer}
                  </div>
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1.25rem",
                  fontSize: "0.84rem",
                  color: "var(--text-muted)",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                  }}
                >
                  <MapPin size={14} color="var(--indigo)" />{" "}
                  {selectedWork.location}
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                  }}
                >
                  <Users size={14} color="var(--sky)" />{" "}
                  {selectedWork.attendance}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
