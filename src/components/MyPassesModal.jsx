import React from "react";
import { X, Ticket, Download, CalendarPlus, Trash2 } from "lucide-react";
import {
  downloadEventPassPNG,
  downloadCalendarICS,
} from "../utils/eventExports";

export default function MyPassesModal({
  isOpen,
  passes,
  onClose,
  onClearPass,
}) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 115,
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
          maxHeight: "85vh",
          overflowY: "auto",
          borderRadius: "24px",
          padding: "1.85rem",
          position: "relative",
          border: "1px solid var(--border-strong)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close My Passes"
          style={{
            position: "absolute",
            top: "1.15rem",
            right: "1.15rem",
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
            gap: "0.45rem",
            fontSize: "0.76rem",
            color: "var(--indigo)",
            fontWeight: 700,
            marginBottom: "0.4rem",
          }}
        >
          <Ticket size={14} />
          <span>DIGITAL WALLET</span>
        </div>

        <h3
          className="font-display"
          style={{
            fontSize: "1.5rem",
            fontWeight: 800,
            color: "var(--text-primary)",
            marginBottom: "1.25rem",
          }}
        >
          My Booked E-Passes ({passes.length})
        </h3>

        {passes.length === 0 ? (
          <div
            style={{
              padding: "2.5rem 1.25rem",
              textAlign: "center",
              borderRadius: "16px",
              background: "var(--pill-bg)",
              border: "1px dashed var(--border-strong)",
              color: "var(--text-secondary)",
            }}
          >
            <p style={{ fontSize: "0.95rem" }}>
              No passes booked yet. Join any event or register to store your
              downloadable E-Passes here!
            </p>
          </div>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {passes.map((p) => (
              <div
                key={p.id}
                className="glass-panel"
                style={{
                  borderRadius: "18px",
                  padding: "1.15rem 1.25rem",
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
                      fontSize: "0.75rem",
                      color: "var(--sky)",
                      fontWeight: 700,
                    }}
                  >
                    {p.id} • {p.qty}x Pass
                  </div>
                  <div
                    className="font-display"
                    style={{
                      fontSize: "1.08rem",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      marginTop: "0.2rem",
                    }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{
                      fontSize: "0.82rem",
                      color: "var(--text-secondary)",
                      marginTop: "0.25rem",
                    }}
                  >
                    {p.attendeeName} • {p.date} •{" "}
                    {p.total === 0 ? "FREE" : `₹${p.total}`}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.45rem",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => downloadEventPassPNG(p)}
                    className="btn-primary"
                    style={{ padding: "0.52rem 0.9rem", fontSize: "0.8rem" }}
                  >
                    <Download size={14} />
                    <span>PNG</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      downloadCalendarICS({
                        title: p.title,
                        venue: p.venue,
                        description: `Pass ${p.id}`,
                      })
                    }
                    className="btn-ghost"
                    style={{ padding: "0.52rem 0.8rem", fontSize: "0.8rem" }}
                    title="Add to Calendar"
                  >
                    <CalendarPlus size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onClearPass(p.id)}
                    className="btn-ghost"
                    style={{
                      padding: "0.52rem 0.75rem",
                      fontSize: "0.8rem",
                      color: "var(--rose)",
                    }}
                    title="Remove Pass"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
