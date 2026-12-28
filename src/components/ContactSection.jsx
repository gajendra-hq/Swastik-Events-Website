import React, { useState } from "react";
import {
  Mail,
  Clock,
  MapPin,
  Send,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

const FAQS = [
  {
    q: "How can I host a college or corporate event on Swastik Events?",
    a: 'Click "Host Event" in the top bar, fill in your event title, category, venue, seats, and ticket fee — your event is published live immediately and open for attendees to join.',
  },
  {
    q: "Are student discount promo codes supported?",
    a: "Yes! Use STUDENT50 for 50% off or SWASTIK20 for 20% off during checkout on any paid event or pass tier.",
  },
  {
    q: "Where can I re-download my E-Pass or add events to my calendar?",
    a: 'All booked passes are automatically saved in the "My Passes" wallet in the top navbar, where you can download the high-res PNG badge or export a .ICS calendar invite anytime.',
  },
];

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Host a College / Corporate Event");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contact"
      style={{ padding: "3.25rem 0 3rem", position: "relative" }}
    >
      <div className="section-container">
        <div style={{ maxWidth: "640px", marginBottom: "2.5rem" }}>
          <div
            className="font-mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.78rem",
              color: "var(--indigo)",
              letterSpacing: "0.1em",
              marginBottom: "0.5rem",
              fontWeight: 700,
            }}
          >
            <Mail size={14} />
            <span>GET IN TOUCH</span>
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(1.75rem, 2.8vw, 2.35rem)",
              fontWeight: 800,
              lineHeight: 1.12,
            }}
          >
            Contact <span className="text-holo">Swastik Events</span>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              marginTop: "0.75rem",
              lineHeight: 1.6,
            }}
          >
            Planning a college fest, corporate summit, or sponsorship
            partnership? Reach out and our team will respond within 24 hours.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
            gap: "1.75rem",
            alignItems: "start",
            marginBottom: "3.5rem",
          }}
        >
          {/* Contact Info Cards */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {[
              {
                icon: Mail,
                label: "Email Support",
                value: "hello@swastikevents.in",
                color: "var(--sky)",
              },
              {
                icon: Clock,
                label: "Inquiry Desk Hours",
                value: "Mon – Sat • 10:00 AM – 6:00 PM IST",
                color: "var(--rose)",
              },
              {
                icon: MapPin,
                label: "Campus & Corporate Hub",
                value: "Student Activity & Auditorium Wing, India",
                color: "var(--indigo)",
              },
            ].map((info) => {
              const Icon = info.icon;
              return (
                <div
                  key={info.label}
                  className="glass-panel"
                  style={{
                    borderRadius: "20px",
                    padding: "1.35rem 1.5rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "14px",
                      background: "var(--pill-bg)",
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} color={info.color} />
                  </div>
                  <div>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      {info.label}
                    </div>
                    <div
                      style={{
                        fontSize: "0.96rem",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        marginTop: "0.2rem",
                      }}
                    >
                      {info.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contact Form */}
          <div
            className="glass-panel-strong"
            style={{ borderRadius: "24px", padding: "1.85rem" }}
          >
            {!sent ? (
              <form
                onSubmit={handleSubmit}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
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
                    YOUR NAME *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    style={{
                      width: "100%",
                      padding: "0.82rem 0.95rem",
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
                    placeholder="you@example.com"
                    style={{
                      width: "100%",
                      padding: "0.82rem 0.95rem",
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
                    INQUIRY TYPE
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "0.82rem 0.95rem",
                      borderRadius: "12px",
                      border: "1px solid var(--border-strong)",
                      background: "var(--input-bg)",
                      color: "var(--text-primary)",
                      fontSize: "0.92rem",
                      outline: "none",
                    }}
                  >
                    <option>Host a College / Corporate Event</option>
                    <option>Ticket &amp; Registration Support</option>
                    <option>Sponsorship &amp; Partnership</option>
                    <option>General Feedback</option>
                  </select>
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
                    MESSAGE *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your event or question..."
                    style={{
                      width: "100%",
                      padding: "0.82rem 0.95rem",
                      borderRadius: "12px",
                      border: "1px solid var(--border-strong)",
                      background: "var(--input-bg)",
                      color: "var(--text-primary)",
                      fontSize: "0.92rem",
                      fontFamily: "var(--font-sans)",
                      outline: "none",
                      resize: "vertical",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: "100%" }}
                >
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </form>
            ) : (
              <div style={{ textAlign: "center", padding: "1.75rem 0.5rem" }}>
                <CheckCircle2
                  size={42}
                  color="var(--sky)"
                  style={{ margin: "0 auto 0.85rem" }}
                />
                <h3
                  className="font-display"
                  style={{
                    fontSize: "1.45rem",
                    fontWeight: 800,
                    color: "var(--text-primary)",
                  }}
                >
                  Message Received!
                </h3>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    margin: "0.5rem 0 1.25rem",
                    fontSize: "0.9rem",
                  }}
                >
                  Thanks {name}, our Swastik Events team will reply to {email}{" "}
                  shortly.
                </p>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    setSent(false);
                    setMessage("");
                  }}
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div style={{ maxWidth: "820px" }}>
          <h3
            className="font-display"
            style={{
              fontSize: "1.35rem",
              fontWeight: 800,
              color: "var(--text-primary)",
              marginBottom: "1.1rem",
            }}
          >
            Frequently Asked Questions
          </h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
          >
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="glass-panel"
                  style={{ borderRadius: "16px", overflow: "hidden" }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    style={{
                      width: "100%",
                      padding: "1.05rem 1.25rem",
                      background: "transparent",
                      border: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "1rem",
                      textAlign: "left",
                      color: "var(--text-primary)",
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      cursor: "pointer",
                    }}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={17}
                      color="var(--indigo)"
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: "0 1.25rem 1.1rem",
                        fontSize: "0.9rem",
                        lineHeight: 1.6,
                        color: "var(--text-secondary)",
                      }}
                    >
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
