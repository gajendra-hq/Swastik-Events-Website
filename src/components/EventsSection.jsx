import React, { useState } from "react";
import {
  MapPin,
  Clock,
  Users,
  ArrowUpRight,
  Sparkles,
  PlusCircle,
  Search,
  Heart,
  Trash2,
  Info,
} from "lucide-react";
import { EVENT_CATEGORIES } from "../data/eventsData";
import EventDetailsModal from "./EventDetailsModal";

function EventCard({
  event,
  isSaved,
  onToggleSave,
  onViewDetails,
  onBook,
  onDelete,
}) {
  const seatPct = Math.min(
    100,
    Math.round(
      ((event.totalSeats - event.seatsLeft) / Math.max(event.totalSeats, 1)) *
        100,
    ),
  );
  const isCustom = String(event.id).startsWith("custom-");

  return (
    <article
      className="glass-panel editorial-card"
      style={{
        borderRadius: "20px",
        overflow: "hidden",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        {/* Visual-First Event Banner (No gimmicky 3D tilt) */}
        {event.image && (
          <div
            onClick={() => onViewDetails(event)}
            style={{
              position: "relative",
              height: "195px",
              overflow: "hidden",
              background: "var(--pill-bg)",
              cursor: "pointer",
            }}
          >
            <img
              src={event.image}
              alt={event.title}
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
                  "linear-gradient(180deg, rgba(11,12,16,0.06) 35%, rgba(11,12,16,0.68) 100%)",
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
                padding: "0.25rem 0.7rem",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.94)",
                color: "#111827",
              }}
            >
              {event.badge}
            </span>

            {/* Save & Delete Controls */}
            <div
              style={{
                position: "absolute",
                top: "0.7rem",
                right: "0.7rem",
                display: "flex",
                gap: "0.35rem",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => onToggleSave(event.id)}
                aria-label={isSaved ? "Remove from saved events" : "Save event"}
                title={isSaved ? "Saved" : "Save event"}
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  border: "none",
                  background: "rgba(11, 12, 16, 0.72)",
                  color: isSaved ? "#fb7185" : "#ffffff",
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                  backdropFilter: "blur(6px)",
                }}
              >
                <Heart size={15} fill={isSaved ? "#fb7185" : "none"} />
              </button>
              {isCustom && onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(event.id)}
                  aria-label="Delete hosted event"
                  title="Delete hosted event"
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    border: "none",
                    background: "rgba(239, 68, 68, 0.85)",
                    color: "#ffffff",
                    display: "grid",
                    placeItems: "center",
                    cursor: "pointer",
                  }}
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>

            <span
              className="font-mono"
              style={{
                position: "absolute",
                bottom: "0.65rem",
                right: "0.75rem",
                fontSize: "0.76rem",
                fontWeight: 700,
                color: "#ffffff",
                background: "rgba(11, 12, 16, 0.68)",
                backdropFilter: "blur(6px)",
                padding: "0.24rem 0.6rem",
                borderRadius: "8px",
              }}
            >
              {event.prizePool}
            </span>
          </div>
        )}

        {/* Scannable Metadata -> Title -> Organizer */}
        <div style={{ padding: "1.25rem 1.35rem 0.75rem" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.85rem",
              fontSize: "0.8rem",
              color: "var(--sky)",
              fontWeight: 600,
              marginBottom: "0.45rem",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.32rem",
              }}
            >
              <Clock size={13} /> {event.date}
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.32rem",
                color: "var(--text-muted)",
              }}
            >
              <MapPin size={13} /> {event.venue}
            </span>
          </div>

          <h3
            onClick={() => onViewDetails(event)}
            className="font-display"
            style={{
              fontSize: "1.2rem",
              fontWeight: 700,
              lineHeight: 1.28,
              marginBottom: "0.35rem",
              color: "var(--text-primary)",
              cursor: "pointer",
            }}
          >
            {event.title}
          </h3>

          {event.organizer && (
            <div
              style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}
            >
              by {event.organizer}
            </div>
          )}
        </div>
      </div>

      {/* Clean Footer Strip: Capacity + Entry Fee + Details/Join */}
      <div style={{ padding: "0 1.35rem 1.35rem" }}>
        <div style={{ marginBottom: "0.95rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.76rem",
              marginBottom: "0.35rem",
            }}
          >
            <span
              style={{
                color: "var(--text-secondary)",
                display: "flex",
                alignItems: "center",
                gap: "0.35rem",
              }}
            >
              <Users size={13} /> {event.seatsLeft} seats left
            </span>
            <span
              className="font-mono"
              style={{ color: "var(--indigo)", fontWeight: 700 }}
            >
              {seatPct}% Filled
            </span>
          </div>
          <div
            style={{
              height: "5px",
              borderRadius: "999px",
              background: "var(--pill-bg)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${seatPct}%`,
                height: "100%",
                background: "var(--grad-brand)",
                borderRadius: "999px",
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.65rem",
            paddingTop: "0.85rem",
            borderTop: "1px solid var(--border-glass)",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "0.74rem",
                color: "var(--text-muted)",
                display: "block",
                fontWeight: 600,
              }}
            >
              PASS
            </span>
            <span
              className="font-display"
              style={{
                fontSize: "1.25rem",
                fontWeight: 800,
                color: "var(--text-primary)",
              }}
            >
              {event.price === 0 ? "FREE" : `₹${event.price}`}
            </span>
          </div>

          <div
            style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}
          >
            <button
              type="button"
              onClick={() => onViewDetails(event)}
              className="btn-ghost"
              style={{ padding: "0.58rem 0.9rem", fontSize: "0.82rem" }}
              title="View Details & Add to Calendar"
            >
              <Info size={14} />
              <span>Details</span>
            </button>

            <button
              type="button"
              onClick={() => onBook(event)}
              disabled={event.seatsLeft <= 0}
              className="btn-primary"
              style={{
                padding: "0.6rem 1.1rem",
                fontSize: "0.84rem",
                opacity: event.seatsLeft <= 0 ? 0.5 : 1,
              }}
            >
              <span>{event.seatsLeft <= 0 ? "Sold Out" : "Join"}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function EventsSection({
  events,
  activeCategory: controlledCategory,
  onCategoryChange,
  savedEventIds = [],
  onToggleSaveEvent,
  onBookEvent,
  onOpenHost,
  onDeleteEvent,
}) {
  const [internalCategory, setInternalCategory] = useState("all");
  const activeCategory =
    controlledCategory !== undefined ? controlledCategory : internalCategory;
  const setActiveCategory = (cat) => {
    if (onCategoryChange) onCategoryChange(cat);
    else setInternalCategory(cat);
  };
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [savedOnly, setSavedOnly] = useState(false);
  const [detailEvent, setDetailEvent] = useState(null);

  const filteredEvents = events
    .filter((ev) => {
      const matchesCat =
        activeCategory === "all" || ev.category === activeCategory;
      const matchesSaved = !savedOnly || savedEventIds.includes(ev.id);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q) ||
        (ev.organizer && ev.organizer.toLowerCase().includes(q));
      return matchesCat && matchesSaved && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "seats-fast") return a.seatsLeft - b.seatsLeft;
      return 0;
    });

  return (
    <section
      id="events"
      style={{ padding: "3.25rem 0 3.5rem", position: "relative" }}
    >
      <div className="section-container">
        {/* Motivec-Inspired Conference & Events Header Banner */}
        <div
          style={{
            position: "relative",
            borderRadius: "24px",
            overflow: "hidden",
            padding: "2.35rem clamp(1.4rem, 3.5vw, 2.5rem)",
            marginBottom: "2rem",
            border: "1px solid var(--border-strong)",
            backgroundColor: "#131622",
          }}
        >
          <img
            src="./images/concert.jpg"
            alt="Swastik live events lineup"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.34,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(95deg, rgba(13,14,17,0.92) 0%, rgba(13,14,17,0.72) 60%, rgba(13,14,17,0.55) 100%)",
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 2,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.25rem",
            }}
          >
            <div>
              <div
                className="font-mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  fontSize: "0.76rem",
                  color: "#fbbf24",
                  letterSpacing: "0.1em",
                  marginBottom: "0.45rem",
                  fontWeight: 700,
                }}
              >
                <Sparkles size={14} />
                <span>HOME / UPCOMING EVENTS</span>
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(1.85rem, 3vw, 2.55rem)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  color: "#ffffff",
                }}
              >
                Upcoming Experiences
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenHost}
              className="btn-primary"
              style={{ padding: "0.75rem 1.4rem", fontSize: "0.9rem" }}
            >
              <PlusCircle size={16} />
              <span>Host New Event</span>
            </button>
          </div>
        </div>

        {/* Filter, Search, Saved & Sort Controls Bar */}
        <div
          className="glass-panel"
          style={{
            borderRadius: "18px",
            padding: "0.9rem 1.1rem",
            marginBottom: "2rem",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            {EVENT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    padding: "0.48rem 0.95rem",
                    borderRadius: "999px",
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    border: active
                      ? "1px solid var(--indigo)"
                      : "1px solid var(--border-strong)",
                    background: active ? "var(--grad-brand)" : "var(--pill-bg)",
                    color: active ? "#ffffff" : "var(--text-secondary)",
                  }}
                >
                  {cat.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
                padding: "0.48rem 0.9rem",
                borderRadius: "999px",
                fontSize: "0.84rem",
                fontWeight: 600,
                cursor: "pointer",
                border: savedOnly
                  ? "1px solid var(--rose)"
                  : "1px solid var(--border-strong)",
                background: savedOnly
                  ? "rgba(244, 63, 94, 0.14)"
                  : "var(--pill-bg)",
                color: savedOnly ? "var(--rose)" : "var(--text-secondary)",
              }}
            >
              <Heart size={13} fill={savedOnly ? "currentColor" : "none"} />
              <span>Saved ({savedEventIds.length})</span>
            </button>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.55rem",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                padding: "0.45rem 0.9rem",
                borderRadius: "999px",
                border: "1px solid var(--border-strong)",
                background: "var(--input-bg)",
              }}
            >
              <Search size={14} color="var(--text-muted)" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events..."
                style={{
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  color: "var(--text-primary)",
                  fontSize: "0.84rem",
                  width: "140px",
                }}
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort events"
              style={{
                padding: "0.48rem 0.85rem",
                borderRadius: "999px",
                border: "1px solid var(--border-strong)",
                background: "var(--input-bg)",
                color: "var(--text-primary)",
                fontSize: "0.84rem",
                fontWeight: 500,
                outline: "none",
                cursor: "pointer",
              }}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="seats-fast">Seats Filling Fast</option>
            </select>
          </div>
        </div>

        {filteredEvents.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(310px, 100%), 1fr))",
              gap: "1.5rem",
            }}
          >
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isSaved={savedEventIds.includes(event.id)}
                onToggleSave={onToggleSaveEvent}
                onViewDetails={setDetailEvent}
                onBook={onBookEvent}
                onDelete={onDeleteEvent}
              />
            ))}
          </div>
        ) : (
          <div
            className="glass-panel"
            style={{
              borderRadius: "20px",
              padding: "3rem 1.5rem",
              textAlign: "center",
              color: "var(--text-secondary)",
            }}
          >
            <p style={{ fontSize: "1rem", marginBottom: "1rem" }}>
              No matching events found. Try clearing your filters or search
              query.
            </p>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
                setSavedOnly(false);
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <EventDetailsModal
        event={detailEvent}
        onClose={() => setDetailEvent(null)}
        onBook={onBookEvent}
      />
    </section>
  );
}
