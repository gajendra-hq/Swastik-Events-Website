import React, { useState } from "react";
import {
  X,
  CalendarPlus,
  Share2,
  Check,
  MapPin,
  Clock,
  Users,
  User,
  ArrowUpRight,
} from "lucide-react";
import { downloadCalendarICS } from "../utils/eventExports";

export default function EventDetailsModal({ event, onClose, onBook }) {
  const [copied, setCopied] = useState(false);

  if (!event) return null;

  const seatPct = Math.round(
    ((event.totalSeats - event.seatsLeft) / event.totalSeats) * 100,
  );

  const handleCopyShare = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}#/events`;
      await navigator.clipboard.writeText(
        `${event.title} — ${event.date} at ${event.venue} (${shareUrl})`,
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 105,
        background: "rgba(9, 13, 22, 0.65)",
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
          width: "min(620px, 100%)",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "24px",
          padding: "1.75rem",
          position: "relative",
          border: "1px solid var(--border-strong)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close event details"
          style={{
            position: "absolute",
            top: "1.1rem",
            right: "1.1rem",
            zIndex: 4,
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

        {event.image && (
          <div
            style={{
              height: "210px",
              borderRadius: "16px",
              overflow: "hidden",
              marginBottom: "1.25rem",
            }}
          >
            <img
              src={event.image}
              alt={event.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        )}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.6rem",
            marginBottom: "0.65rem",
          }}
        >
          <span
            className="font-mono"
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              padding: "0.28rem 0.7rem",
              borderRadius: "999px",
              background: "var(--pill-bg)",
              color: "var(--indigo)",
              border: "1px solid var(--border-strong)",
            }}
          >
            {event.badge}
          </span>
          <span
            className="font-mono"
            style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}
          >
            {event.prizePool}
          </span>
        </div>

        <h3
          className="font-display"
          style={{
            fontSize: "1.55rem",
            fontWeight: 800,
            color: "var(--text-primary)",
            marginBottom: "0.4rem",
          }}
        >
          {event.title}
        </h3>

        {event.organizer && (
          <div
            style={{
              fontSize: "0.86rem",
              color: "var(--sky)",
              fontWeight: 600,
              marginBottom: "0.85rem",
            }}
          >
            Organized by {event.organizer}
          </div>
        )}

        <p
          style={{
            fontSize: "0.96rem",
            lineHeight: 1.65,
            color: "var(--text-secondary)",
            marginBottom: "1.25rem",
          }}
        >
          {event.description}
        </p>

        {/* Key Logistics Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "0.75rem",
            padding: "1rem",
            borderRadius: "16px",
            background: "var(--pill-bg)",
            border: "1px solid var(--border-glass)",
            marginBottom: "1.25rem",
            fontSize: "0.86rem",
            color: "var(--text-primary)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Clock size={15} color="var(--indigo)" />
            <span>{event.date}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <MapPin size={15} color="var(--sky)" />
            <span>{event.venue}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <User size={15} color="var(--rose)" />
            <span>{event.speaker}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Users size={15} color="var(--emerald)" />
            <span>
              {event.seatsLeft} / {event.totalSeats} seats ({seatPct}% full)
            </span>
          </div>
        </div>

        {/* Highlights */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginBottom: "1.4rem",
          }}
        >
          {event.highlights?.map((h) => (
            <span
              key={h}
              style={{
                fontSize: "0.8rem",
                padding: "0.35rem 0.75rem",
                borderRadius: "999px",
                background: "var(--pill-bg)",
                border: "1px solid var(--border-glass)",
                color: "var(--text-secondary)",
                fontWeight: 500,
              }}
            >
              ✓ {h}
            </span>
          ))}
        </div>

        {/* Action Deck */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <div style={{ display: "flex", gap: "0.55rem" }}>
            <button
              type="button"
              onClick={() => downloadCalendarICS(event)}
              className="btn-ghost"
              style={{ padding: "0.65rem 1rem", fontSize: "0.84rem" }}
            >
              <CalendarPlus size={15} color="var(--indigo)" />
              <span>Add to Calendar</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShare}
              className="btn-ghost"
              style={{ padding: "0.65rem 1rem", fontSize: "0.84rem" }}
            >
              {copied ? (
                <Check size={15} color="var(--emerald)" />
              ) : (
                <Share2 size={15} color="var(--sky)" />
              )}
              <span>{copied ? "Copied!" : "Share"}</span>
            </button>
          </div>

          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              onClose();
              onBook(event);
            }}
            style={{ padding: "0.75rem 1.45rem" }}
          >
            <span>Join ({event.price === 0 ? "Free" : `₹${event.price}`})</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
