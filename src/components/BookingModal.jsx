import React, { useState, useEffect } from "react";
import {
  X,
  CheckCircle2,
  Ticket,
  Sparkles,
  ArrowRight,
  Download,
  CalendarPlus,
  Tag,
} from "lucide-react";
import { PASS_TIERS } from "../data/eventsData";
import {
  downloadEventPassPNG,
  downloadCalendarICS,
  PROMO_CODES,
} from "../utils/eventExports";

export default function BookingModal({
  isOpen,
  item,
  onClose,
  onConfirmBooking,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [qty, setQty] = useState(1);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const activeItem = item || {
    id: "pass-creator-pro",
    title: PASS_TIERS[1].name,
    price: PASS_TIERS[1].price,
    venue: "All-Access Summit Pass",
    date: "March 20–22, 2027",
  };

  useEffect(() => {
    if (isOpen) {
      setConfirmed(false);
      setName(item?.prefillName || "");
      setOrg(item?.prefillOrg || "");
      setQty(1);
      setPromoInput("");
      setAppliedPromo(null);
      setPromoError("");
    }
  }, [isOpen, item]);

  if (!isOpen) return null;

  const basePrice = Number(activeItem.price ?? 499);
  const subtotal = basePrice * qty;
  const discount = appliedPromo ? Math.round(subtotal * appliedPromo.pct) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo({ code, ...PROMO_CODES[code] });
      setPromoError("");
    } else {
      setAppliedPromo(null);
      setPromoError("Try STUDENT50 or SWASTIK20");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomCode = Math.random().toString(36).substring(2, 7).toUpperCase();
    const newId = `SWK-27-${randomCode}`;
    setTicketId(newId);
    setConfirmed(true);

    if (onConfirmBooking) {
      onConfirmBooking(
        {
          id: newId,
          title: activeItem.title,
          date: activeItem.date,
          venue: activeItem.venue,
          attendeeName: name,
          email,
          org,
          qty,
          total,
          createdAt: new Date().toLocaleDateString(),
        },
        activeItem.id,
        qty,
      );
    }
  };

  const handleDownloadPass = () => {
    downloadEventPassPNG({
      title: activeItem.title,
      date: activeItem.date,
      venue: activeItem.venue,
      attendeeName: name,
      qty,
      passId: ticketId,
      total,
      email,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 110,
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
          width: "min(520px, 100%)",
          maxHeight: "90vh",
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
          aria-label="Close booking modal"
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

        {!confirmed ? (
          <form onSubmit={handleSubmit}>
            <div
              className="font-mono"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                fontSize: "0.76rem",
                color: "var(--indigo)",
                fontWeight: 700,
                marginBottom: "0.45rem",
              }}
            >
              <Ticket size={14} />
              <span>INSTANT PASS RESERVATION</span>
            </div>

            <h3
              className="font-display"
              style={{
                fontSize: "1.45rem",
                fontWeight: 800,
                marginBottom: "0.3rem",
                color: "var(--text-primary)",
              }}
            >
              {activeItem.title}
            </h3>
            <p
              style={{
                fontSize: "0.88rem",
                color: "var(--text-secondary)",
                marginBottom: "1.25rem",
              }}
            >
              {activeItem.date} • {activeItem.venue}
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.9rem",
                marginBottom: "1.2rem",
              }}
            >
              <div>
                <label
                  className="font-mono"
                  style={{
                    fontSize: "0.74rem",
                    color: "var(--text-secondary)",
                    display: "block",
                    marginBottom: "0.35rem",
                    fontWeight: 600,
                  }}
                >
                  FULL NAME *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter attendee name"
                  style={{
                    width: "100%",
                    padding: "0.78rem 0.95rem",
                    borderRadius: "12px",
                    border: "1px solid var(--border-strong)",
                    background: "var(--input-bg)",
                    color: "var(--text-primary)",
                    fontSize: "0.92rem",
                    outline: "none",
                  }}
                />
              </div>

              <div>
                <label
                  className="font-mono"
                  style={{
                    fontSize: "0.74rem",
                    color: "var(--text-secondary)",
                    display: "block",
                    marginBottom: "0.35rem",
                    fontWeight: 600,
                  }}
                >
                  EMAIL ADDRESS *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu"
                  style={{
                    width: "100%",
                    padding: "0.78rem 0.95rem",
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
                  gridTemplateColumns: "1fr 105px",
                  gap: "0.75rem",
                  alignItems: "end",
                }}
              >
                <div>
                  <input
                    type="text"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Department / Campus"
                    style={{
                      width: "100%",
                      padding: "0.78rem 0.95rem",
                      borderRadius: "12px",
                      border: "1px solid var(--border-strong)",
                      background: "var(--input-bg)",
                      color: "var(--text-primary)",
                      fontSize: "0.92rem",
                      outline: "none",
                    }}
                  />
                </div>

                <div>
                  <label
                    className="font-mono"
                    style={{
                      fontSize: "0.74rem",
                      color: "var(--text-secondary)",
                      display: "block",
                      marginBottom: "0.35rem",
                      fontWeight: 600,
                    }}
                  >
                    PASSES
                  </label>
                  <select
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    style={{
                      width: "100%",
                      padding: "0.78rem 0.65rem",
                      borderRadius: "12px",
                      border: "1px solid var(--border-strong)",
                      background: "var(--input-bg)",
                      color: "var(--text-primary)",
                      fontSize: "0.92rem",
                      outline: "none",
                    }}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n}x
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Promo Code Input */}
              {subtotal > 0 && (
                <div>
                  <label
                    className="font-mono"
                    style={{
                      fontSize: "0.74rem",
                      color: "var(--text-secondary)",
                      display: "block",
                      marginBottom: "0.35rem",
                      fontWeight: 600,
                    }}
                  >
                    PROMO CODE (TRY: STUDENT50 / SWASTIK20)
                  </label>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Enter promo code"
                      style={{
                        flex: 1,
                        padding: "0.72rem 0.9rem",
                        borderRadius: "12px",
                        border: "1px solid var(--border-strong)",
                        background: "var(--input-bg)",
                        color: "var(--text-primary)",
                        fontSize: "0.88rem",
                        outline: "none",
                      }}
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="btn-ghost"
                      style={{ padding: "0.72rem 1rem", fontSize: "0.84rem" }}
                    >
                      <Tag size={14} color="var(--indigo)" />
                      <span>Apply</span>
                    </button>
                  </div>
                  {appliedPromo && (
                    <div
                      style={{
                        fontSize: "0.78rem",
                        color: "var(--emerald)",
                        marginTop: "0.3rem",
                        fontWeight: 600,
                      }}
                    >
                      Applied {appliedPromo.code}: {appliedPromo.label} (-₹
                      {discount})
                    </div>
                  )}
                  {promoError && (
                    <div
                      style={{
                        fontSize: "0.78rem",
                        color: "var(--rose)",
                        marginTop: "0.3rem",
                      }}
                    >
                      {promoError}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.9rem 1.1rem",
                borderRadius: "14px",
                background: "var(--pill-bg)",
                border: "1px solid var(--border-glass)",
                marginBottom: "1.15rem",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: "0.88rem",
                    color: "var(--text-secondary)",
                    fontWeight: 600,
                  }}
                >
                  Total Payable
                </span>
                {discount > 0 && (
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      textDecoration: "line-through",
                      marginLeft: "0.5rem",
                    }}
                  >
                    ₹{subtotal}
                  </span>
                )}
              </div>
              <span
                className="font-display"
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 800,
                  color: "var(--indigo)",
                }}
              >
                {total === 0 ? "FREE" : `₹${total}`}
              </span>
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ width: "100%", padding: "0.92rem" }}
            >
              <span>Confirm &amp; Generate Digital Pass</span>
              <ArrowRight size={17} />
            </button>
          </form>
        ) : (
          <div style={{ textAlign: "center", padding: "0.75rem 0" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                background: "rgba(16, 185, 129, 0.14)",
                border: "1px solid var(--emerald)",
                display: "grid",
                placeItems: "center",
                margin: "0 auto 1rem",
              }}
            >
              <CheckCircle2 size={30} color="var(--emerald)" />
            </div>

            <div
              className="font-mono"
              style={{
                fontSize: "0.76rem",
                color: "var(--emerald)",
                letterSpacing: "0.1em",
                fontWeight: 700,
              }}
            >
              BOOKING SAVED TO MY PASSES
            </div>
            <h3
              className="font-display"
              style={{
                fontSize: "1.6rem",
                fontWeight: 800,
                margin: "0.35rem 0 0.5rem",
                color: "var(--text-primary)",
              }}
            >
              You’re In, {name.split(" ")[0]}!
            </h3>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-secondary)",
                marginBottom: "1.2rem",
              }}
            >
              Your {qty}x pass for <strong>{activeItem.title}</strong> is
              confirmed and saved in My Passes.
            </p>

            <div
              style={{
                padding: "1rem",
                borderRadius: "16px",
                background: "var(--pill-bg)",
                border: "1px dashed var(--indigo)",
                marginBottom: "1.25rem",
              }}
            >
              <div
                className="font-mono"
                style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}
              >
                DIGITAL PASS ID
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  color: "var(--indigo)",
                  marginTop: "0.2rem",
                }}
              >
                {ticketId}
              </div>
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "var(--text-secondary)",
                  marginTop: "0.3rem",
                }}
              >
                Sent to {email}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem",
              }}
            >
              <button
                type="button"
                className="btn-primary"
                onClick={handleDownloadPass}
                style={{ width: "100%" }}
              >
                <Download size={16} />
                <span>Download E-Pass (.PNG)</span>
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => downloadCalendarICS(activeItem)}
                style={{ width: "100%" }}
              >
                <CalendarPlus size={16} color="var(--sky)" />
                <span>Add to Calendar (.ICS)</span>
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={onClose}
                style={{ width: "100%" }}
              >
                <Sparkles size={16} />
                <span>Done</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
