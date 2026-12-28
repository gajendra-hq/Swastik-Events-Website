import React, { useState } from "react";
import { Bot, X, Send, Sparkles, ArrowUpRight } from "lucide-react";
import { EVENTS_DATA, PASS_TIERS } from "../data/eventsData";
import { soundEngine } from "../utils/soundEngine";

const QUICK_PROMPTS = [
  "Best event for AI & coding?",
  "Show VIP Pass benefits",
  "Esports & concert details",
];

function buildAIReply(query) {
  const q = query.toLowerCase();

  if (
    q.includes("ai") ||
    q.includes("hack") ||
    q.includes("cod") ||
    q.includes("tech")
  ) {
    const hack = EVENTS_DATA[0];
    return {
      text: `For AI & coding, **${hack.title}** is our flagship 36-hour sprint (${hack.prizePool} prize pool) at ${hack.venue}. You can also check **Creative WebGL & GLSL Lab** on Day 1!`,
      event: hack,
    };
  }

  if (
    q.includes("vip") ||
    q.includes("pass") ||
    q.includes("price") ||
    q.includes("ticket")
  ) {
    const vip = PASS_TIERS[2];
    return {
      text: `Passes start at ₹299 (Explorer), ₹699 (Creator Pro), and **₹${vip.price} (${vip.name})** which includes VIP Skybox, Backstage Lounge & a custom 3D metallic badge!`,
      event: {
        title: vip.name,
        price: vip.price,
        venue: "All-Access Summit Pass",
        date: "March 20–22, 2027",
      },
    };
  }

  if (
    q.includes("esport") ||
    q.includes("valorant") ||
    q.includes("music") ||
    q.includes("concert")
  ) {
    const concert = EVENTS_DATA[1];
    return {
      text: `Day 2 is packed! **Protocol Zero: Valorant LAN** starts at 11:00 AM (₹80,000 prize pool), followed by **${concert.title}** at 8:30 PM on the 3D Main Stage.`,
      event: concert,
    };
  }

  return {
    text: `Welcome to AETHER ’27! Ask me about the **36H AI Hackathon**, **3D Main Stage Concert**, **Valorant LAN**, or **Pass Tiers** — I can even reserve your seat right here.`,
    event: null,
  };
}

export default function AIConcierge({ onBook }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hi! I’m **AETHER AI**, your spatial summit concierge. Ask me anything about events, passes, or schedule!",
      event: null,
    },
  ]);

  const handleSend = (textToSend) => {
    const clean = (textToSend ?? input).trim();
    if (!clean) return;
    soundEngine.playClick();

    const reply = buildAIReply(clean);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: clean },
      { role: "ai", text: reply.text, event: reply.event },
    ]);
    if (!textToSend) setInput("");
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "1.5rem",
        right: "1.5rem",
        zIndex: 75,
      }}
    >
      {!open ? (
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setOpen(true);
          }}
          className="btn-primary"
          style={{
            padding: "0.85rem 1.35rem",
            boxShadow: "0 14px 36px rgba(79, 70, 229, 0.35)",
          }}
        >
          <Bot size={19} />
          <span>Ask AETHER AI</span>
        </button>
      ) : (
        <div
          className="glass-panel-strong"
          style={{
            width: "min(370px, calc(100vw - 2rem))",
            borderRadius: "24px",
            overflow: "hidden",
            border: "1px solid rgba(79, 70, 229, 0.25)",
            boxShadow: "0 24px 65px rgba(15, 23, 42, 0.18)",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "1rem 1.2rem",
              background: "linear-gradient(135deg, var(--indigo), var(--sky))",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}
            >
              <Sparkles size={17} />
              <div>
                <div
                  className="font-display"
                  style={{ fontWeight: 700, fontSize: "0.98rem" }}
                >
                  AETHER AI Concierge
                </div>
                <div
                  className="font-mono"
                  style={{ fontSize: "0.65rem", opacity: 0.9 }}
                >
                  SMART SUMMIT ASSISTANT
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Concierge"
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "50%",
                border: "none",
                background: "rgba(255,255,255,0.2)",
                color: "#ffffff",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              maxHeight: "290px",
              overflowY: "auto",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
              background: "rgba(246, 248, 252, 0.85)",
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                  maxWidth: "88%",
                }}
              >
                <div
                  style={{
                    padding: "0.72rem 0.95rem",
                    borderRadius:
                      m.role === "user"
                        ? "16px 16px 4px 16px"
                        : "16px 16px 16px 4px",
                    background: m.role === "user" ? "var(--indigo)" : "#ffffff",
                    color:
                      m.role === "user" ? "#ffffff" : "var(--text-primary)",
                    fontSize: "0.84rem",
                    lineHeight: 1.5,
                    border:
                      m.role === "ai"
                        ? "1px solid rgba(15, 23, 42, 0.08)"
                        : "none",
                    boxShadow: "0 4px 12px rgba(15, 23, 42, 0.04)",
                  }}
                >
                  {m.text.replace(/\*\*/g, "")}
                </div>

                {m.event && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onBook(m.event);
                    }}
                    style={{
                      marginTop: "0.4rem",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      padding: "0.4rem 0.8rem",
                      borderRadius: "999px",
                      border: "1px solid var(--indigo)",
                      background: "rgba(79, 70, 229, 0.08)",
                      color: "var(--indigo)",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    <span>
                      Book {m.event.title.split(":")[0]} (₹{m.event.price})
                    </span>
                    <ArrowUpRight size={13} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Quick Prompts */}
          <div
            style={{
              padding: "0.55rem 0.9rem",
              display: "flex",
              flexWrap: "wrap",
              gap: "0.4rem",
              borderTop: "1px solid rgba(15, 23, 42, 0.06)",
              background: "#ffffff",
            }}
          >
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => handleSend(qp)}
                style={{
                  fontSize: "0.72rem",
                  padding: "0.28rem 0.65rem",
                  borderRadius: "999px",
                  border: "1px solid rgba(79, 70, 229, 0.25)",
                  background: "rgba(79, 70, 229, 0.05)",
                  color: "var(--indigo)",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 0.9rem",
              borderTop: "1px solid rgba(15, 23, 42, 0.08)",
              background: "#ffffff",
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about events or passes..."
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                fontSize: "0.86rem",
                color: "var(--text-primary)",
                background: "transparent",
              }}
            />
            <button
              type="submit"
              aria-label="Send message"
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "50%",
                border: "none",
                background: "var(--indigo)",
                color: "#ffffff",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
