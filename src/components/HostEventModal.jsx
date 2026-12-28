import React, { useState } from "react";
import { X, PlusCircle, Sparkles } from "lucide-react";

const CATEGORY_OPTIONS = [
  {
    id: "college",
    label: "College Fest",
    badge: "COLLEGE FEST",
    accent: "#38bdf8",
    image: "./images/hackathon.jpg",
  },
  {
    id: "corporate",
    label: "Corporate & Tech",
    badge: "CORPORATE",
    accent: "#0ea5e9",
    image: "./images/corporate.jpg",
  },
  {
    id: "music",
    label: "Concerts & Cultural Nights",
    badge: "CONCERT",
    accent: "#f97316",
    image: "./images/concert.jpg",
  },
  {
    id: "esports",
    label: "Esports Arena",
    badge: "ESPORTS",
    accent: "#fb923c",
    image: "./images/esports.jpg",
  },
  {
    id: "workshops",
    label: "Workshop & Ceremony",
    badge: "WORKSHOP",
    accent: "#38bdf8",
    image: "./images/workshop.jpg",
  },
];

export default function HostEventModal({ isOpen, onClose, onCreateEvent }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("college");
  const [date, setDate] = useState("Next Sat • 11:00 AM");
  const [venue, setVenue] = useState("");
  const [price, setPrice] = useState("299");
  const [seats, setSeats] = useState("100");
  const [organizer, setOrganizer] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const catMeta =
      CATEGORY_OPTIONS.find((c) => c.id === category) || CATEGORY_OPTIONS[0];
    const parsedSeats = Math.max(10, Number(seats) || 100);
    const parsedPrice = Math.max(0, Number(price) || 0);

    const newEvent = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      category: catMeta.id,
      badge: catMeta.badge,
      date: date.trim() || "Upcoming • 11:00 AM",
      venue: venue.trim() || "Main Auditorium / Online",
      price: parsedPrice,
      seatsLeft: parsedSeats,
      totalSeats: parsedSeats,
      accent: catMeta.accent,
      image: catMeta.image,
      prizePool: parsedPrice === 0 ? "FREE ENTRY" : "OPEN TO JOIN",
      description:
        description.trim() ||
        "Community-hosted event on Swastik Events. Join fellow creators, students, and professionals live!",
      highlights: ["Community Hosted", catMeta.label, "Instant Pass"],
      speaker: organizer.trim() || "Community Host",
      organizer: organizer.trim() || "Community Host",
    };

    onCreateEvent(newEvent);
    setTitle("");
    setVenue("");
    setOrganizer("");
    setDescription("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 110,
        background: "rgba(15, 23, 42, 0.45)",
        backdropFilter: "blur(10px)",
        display: "grid",
        placeItems: "center",
        padding: "1rem",
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel-strong"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(560px, 100%)",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "26px",
          padding: "2rem",
          position: "relative",
          border: "1px solid rgba(79, 70, 229, 0.25)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close host event modal"
          style={{
            position: "absolute",
            top: "1.2rem",
            right: "1.2rem",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid var(--border-strong)",
            background: "var(--bg-surface-strong)",
            color: "var(--text-primary)",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
          }}
        >
          <X size={18} />
        </button>

        <div
          className="font-mono"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            fontSize: "0.74rem",
            color: "var(--indigo)",
            fontWeight: 700,
            marginBottom: "0.45rem",
          }}
        >
          <PlusCircle size={14} />
          <span>PUBLISH YOUR EVENT LIVE</span>
        </div>

        <h3
          className="font-display"
          style={{
            fontSize: "1.65rem",
            fontWeight: 800,
            marginBottom: "0.35rem",
            color: "var(--text-primary)",
          }}
        >
          Host an Event
        </h3>
        <p
          style={{
            fontSize: "0.86rem",
            color: "var(--text-secondary)",
            marginBottom: "1.35rem",
          }}
        >
          Create a college fest, corporate meetup, workshop, or concert — others
          can join immediately!
        </p>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}
        >
          <div>
            <label
              className="font-mono"
              style={{
                fontSize: "0.72rem",
                color: "var(--text-secondary)",
                display: "block",
                marginBottom: "0.35rem",
                fontWeight: 600,
              }}
            >
              EVENT TITLE *
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Annual Tech Symposium / Startup Mixer"
              style={{
                width: "100%",
                padding: "0.8rem 0.95rem",
                borderRadius: "12px",
                border: "1px solid var(--border-strong)",
                background: "var(--input-bg)",
                color: "var(--text-primary)",
                fontSize: "0.92rem",
                outline: "none",
              }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(210px, 100%), 1fr))",
              gap: "0.8rem",
            }}
          >
            <div>
              <label
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--text-secondary)",
                  display: "block",
                  marginBottom: "0.35rem",
                  fontWeight: 600,
                }}
              >
                CATEGORY *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.8rem 0.75rem",
                  borderRadius: "12px",
                  border: "1px solid var(--border-strong)",
                  background: "var(--input-bg)",
                  color: "var(--text-primary)",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--text-secondary)",
                  display: "block",
                  marginBottom: "0.35rem",
                  fontWeight: 600,
                }}
              >
                ORGANIZER / CLUB *
              </label>
              <input
                required
                type="text"
                value={organizer}
                onChange={(e) => setOrganizer(e.target.value)}
                placeholder="e.g. IEEE / Acme Corp"
                style={{
                  width: "100%",
                  padding: "0.8rem 0.95rem",
                  borderRadius: "12px",
                  border: "1px solid var(--border-strong)",
                  background: "var(--input-bg)",
                  color: "var(--text-primary)",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(210px, 100%), 1fr))",
              gap: "0.8rem",
            }}
          >
            <div>
              <label
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--text-secondary)",
                  display: "block",
                  marginBottom: "0.35rem",
                  fontWeight: 600,
                }}
              >
                DATE &amp; TIME *
              </label>
              <input
                required
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="e.g. April 5 • 10:00 AM"
                style={{
                  width: "100%",
                  padding: "0.8rem 0.95rem",
                  borderRadius: "12px",
                  border: "1px solid var(--border-strong)",
                  background: "var(--input-bg)",
                  color: "var(--text-primary)",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--text-secondary)",
                  display: "block",
                  marginBottom: "0.35rem",
                  fontWeight: 600,
                }}
              >
                VENUE / LOCATION *
              </label>
              <input
                required
                type="text"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="e.g. Main Audi / Bengaluru"
                style={{
                  width: "100%",
                  padding: "0.8rem 0.95rem",
                  borderRadius: "12px",
                  border: "1px solid var(--border-strong)",
                  background: "var(--input-bg)",
                  color: "var(--text-primary)",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(210px, 100%), 1fr))",
              gap: "0.8rem",
            }}
          >
            <div>
              <label
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--text-secondary)",
                  display: "block",
                  marginBottom: "0.35rem",
                  fontWeight: 600,
                }}
              >
                ENTRY FEE (₹, 0 = Free)
              </label>
              <input
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.8rem 0.95rem",
                  borderRadius: "12px",
                  border: "1px solid var(--border-strong)",
                  background: "var(--input-bg)",
                  color: "var(--text-primary)",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--text-secondary)",
                  display: "block",
                  marginBottom: "0.35rem",
                  fontWeight: 600,
                }}
              >
                TOTAL SEATS
              </label>
              <input
                type="number"
                min="10"
                value={seats}
                onChange={(e) => setSeats(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.8rem 0.95rem",
                  borderRadius: "12px",
                  border: "1px solid var(--border-strong)",
                  background: "var(--input-bg)",
                  color: "var(--text-primary)",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
            </div>
          </div>

          <div>
            <label
              className="font-mono"
              style={{
                fontSize: "0.72rem",
                color: "var(--text-secondary)",
                display: "block",
                marginBottom: "0.35rem",
                fontWeight: 600,
              }}
            >
              SHORT DESCRIPTION
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What will attendees experience?"
              style={{
                width: "100%",
                padding: "0.8rem 0.95rem",
                borderRadius: "12px",
                border: "1px solid var(--border-strong)",
                background: "var(--input-bg)",
                color: "var(--text-primary)",
                fontSize: "0.9rem",
                fontFamily: "var(--font-sans)",
                outline: "none",
                resize: "vertical",
              }}
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%", padding: "0.95rem", marginTop: "0.25rem" }}
          >
            <Sparkles size={17} />
            <span>Publish Event Live</span>
          </button>
        </form>
      </div>
    </div>
  );
}
