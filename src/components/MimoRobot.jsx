import React, { useState, useEffect, useRef } from "react";

function getMimoResponse(query) {
  const q = query.toLowerCase();

  if (
    q.includes("host") ||
    q.includes("create") ||
    q.includes("publish") ||
    q.includes("add")
  ) {
    return {
      targetSelector: '[data-mimo-target="host-event-btn"]',
      scrollSelector: null,
      speech: "Tap here to host your event.",
    };
  }

  if (
    q.includes("join") ||
    q.includes("book") ||
    q.includes("ticket") ||
    q.includes("reserve")
  ) {
    return {
      targetSelector: '[data-mimo-target="join-event-btn"]',
      scrollSelector: "#events",
      speech: "Tap here to join an event.",
    };
  }

  if (
    q.includes("college") ||
    q.includes("corporate") ||
    q.includes("category") ||
    q.includes("filter")
  ) {
    return {
      targetSelector: '[data-mimo-target="category-filters"]',
      scrollSelector: "#events",
      speech: "Tap here to filter College or Corporate events.",
    };
  }

  if (q.includes("stage") || q.includes("3d")) {
    return {
      targetSelector: "#stage-3d",
      scrollSelector: "#stage-3d",
      speech: "Here is the 3D Main Stage. Drag to rotate.",
    };
  }

  if (q.includes("pass") || q.includes("badge") || q.includes("holo")) {
    return {
      targetSelector: "#holopass",
      scrollSelector: "#holopass",
      speech: "Customize your 3D Pass here.",
    };
  }

  if (q.includes("schedule") || q.includes("time") || q.includes("when")) {
    return {
      targetSelector: "#schedule",
      scrollSelector: "#schedule",
      speech: "Here is the 3-day event schedule.",
    };
  }

  return {
    targetSelector: null,
    scrollSelector: null,
    speech: "Ask me to host, join, or show the 3D stage.",
  };
}

export default function MimoRobot() {
  const [isActive, setIsActive] = useState(false); // false = OFF (Red eyes, corner), true = ON (Green eyes, roaming + voice)
  const [pos, setPos] = useState({ x: 24, y: 24 });
  const [caption, setCaption] = useState("");
  const [highlightRect, setHighlightRect] = useState(null);
  const [isGuiding, setIsGuiding] = useState(false);
  const [facingRight, setFacingRight] = useState(true);

  const recognitionRef = useRef(null);
  const activeRef = useRef(false);
  const isSpeakingRef = useRef(false);

  const getCornerPos = () => ({
    x: Math.max(20, window.innerWidth - 88),
    y: Math.max(100, window.innerHeight - 96),
  });

  useEffect(() => {
    const syncCorner = () => {
      if (!activeRef.current) {
        setPos(getCornerPos());
      }
    };
    syncCorner();
    window.addEventListener("resize", syncCorner);
    return () => window.removeEventListener("resize", syncCorner);
  }, []);

  useEffect(() => {
    if (!isActive || isGuiding) return;

    const moveRoam = () => {
      const pad = 76;
      const maxX = Math.max(pad, window.innerWidth - pad - 60);
      const maxY = Math.max(110, window.innerHeight - pad - 60);
      const nextX = pad + Math.random() * (maxX - pad);
      const nextY = 100 + Math.random() * (maxY - 100);

      setPos((prev) => {
        setFacingRight(nextX >= prev.x);
        return { x: nextX, y: nextY };
      });
    };

    moveRoam();
    const interval = setInterval(moveRoam, 4000);
    return () => clearInterval(interval);
  }, [isActive, isGuiding]);

  const speakEnglish = (text) => {
    setCaption(text);
    try {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "en-US";
        utter.rate = 1.02;
        utter.pitch = 1.1;
        isSpeakingRef.current = true;
        utter.onend = () => {
          setTimeout(() => {
            isSpeakingRef.current = false;
            if (activeRef.current) setCaption("Listening...");
          }, 450);
        };
        utter.onerror = () => {
          isSpeakingRef.current = false;
        };
        window.speechSynthesis.speak(utter);
      }
    } catch {
      isSpeakingRef.current = false;
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
  };

  const handleVoiceQuery = (transcript) => {
    const action = getMimoResponse(transcript);
    setIsGuiding(true);

    if (action.scrollSelector) {
      const sec = document.querySelector(action.scrollSelector);
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    setTimeout(
      () => {
        const targetEl = action.targetSelector
          ? document.querySelector(action.targetSelector)
          : null;
        if (targetEl) {
          const rect = targetEl.getBoundingClientRect();
          const mimoX = Math.min(
            window.innerWidth - 85,
            Math.max(20, rect.left - 66),
          );
          const mimoY = Math.min(
            window.innerHeight - 85,
            Math.max(85, rect.top + rect.height / 2 - 28),
          );
          setPos((prev) => {
            setFacingRight(mimoX >= prev.x);
            return { x: mimoX, y: mimoY };
          });

          setHighlightRect({
            top: rect.top - 6,
            left: rect.left - 6,
            width: rect.width + 12,
            height: rect.height + 12,
          });

          setTimeout(() => {
            setHighlightRect(null);
            setIsGuiding(false);
          }, 4500);
        } else {
          setIsGuiding(false);
        }

        speakEnglish(action.speech);
      },
      action.scrollSelector ? 600 : 80,
    );
  };

  const startListening = () => {
    if (!activeRef.current) return;
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setCaption("Voice not supported in this browser — open in Chrome/Edge.");
      return;
    }

    stopListening();
    const rec = new SpeechRecognition();
    rec.lang = "en-IN";
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    rec.onresult = (event) => {
      if (isSpeakingRef.current) return;
      const latest = event.results[event.results.length - 1];
      const transcript = latest[0]?.transcript?.trim();
      if (!transcript) return;

      if (latest.isFinal) {
        setCaption(`"${transcript}"`);
        handleVoiceQuery(transcript);
      } else {
        setCaption(`Hearing: "${transcript}"`);
      }
    };

    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        setCaption("Microphone blocked — allow mic permission.");
        return;
      }
      if (e.error === "audio-capture") {
        setCaption("No microphone found.");
        return;
      }
      if (activeRef.current) {
        setTimeout(startListening, 600);
      }
    };

    rec.onend = () => {
      if (activeRef.current) {
        setTimeout(startListening, 350);
      }
    };

    recognitionRef.current = rec;
    try {
      rec.start();
    } catch {
      // ignore if already started
    }
  };

  const handleToggleMimo = () => {
    const next = !isActive;
    setIsActive(next);
    activeRef.current = next;

    if (next) {
      // Start voice recognition immediately inside user click gesture
      startListening();
      speakEnglish("How can I help you?");
    } else {
      stopListening();
      isSpeakingRef.current = false;
      try {
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
      setHighlightRect(null);
      setIsGuiding(false);
      setCaption("");
      setPos(getCornerPos());
    }
  };

  useEffect(() => {
    return () => {
      activeRef.current = false;
      stopListening();
    };
  }, []);

  const eyeColor = isActive ? "#22c55e" : "#ef4444";

  return (
    <>
      {highlightRect && (
        <div
          style={{
            position: "fixed",
            top: highlightRect.top,
            left: highlightRect.left,
            width: highlightRect.width,
            height: highlightRect.height,
            borderRadius: "999px",
            border: "3px solid #22c55e",
            boxShadow:
              "0 0 0 6px rgba(34, 197, 94, 0.22), 0 0 28px rgba(34, 197, 94, 0.45)",
            pointerEvents: "none",
            zIndex: 95,
            animation: "pulseGlow 1.1s ease-in-out infinite",
          }}
        >
          <span
            className="font-mono"
            style={{
              position: "absolute",
              top: "-26px",
              left: "50%",
              transform: "translateX(-50%)",
              background: "#22c55e",
              color: "#ffffff",
              fontSize: "0.68rem",
              fontWeight: 700,
              padding: "0.18rem 0.55rem",
              borderRadius: "999px",
              whiteSpace: "nowrap",
            }}
          >
            TAP HERE ↓
          </span>
        </div>
      )}

      <div
        style={{
          position: "fixed",
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          zIndex: 96,
          transition:
            "left 1.6s cubic-bezier(0.22, 1, 0.36, 1), top 1.6s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {isActive && caption && (
          <div
            className="glass-panel-strong"
            style={{
              position: "absolute",
              bottom: "68px",
              right: pos.x > window.innerWidth / 2 ? "0px" : "auto",
              left: pos.x > window.innerWidth / 2 ? "auto" : "0px",
              padding: "0.45rem 0.85rem",
              borderRadius: "999px",
              fontSize: "0.78rem",
              fontWeight: 600,
              color: "var(--text-primary)",
              whiteSpace: "nowrap",
              border: "1px solid rgba(34, 197, 94, 0.4)",
              boxShadow: "0 10px 24px rgba(15, 23, 42, 0.12)",
              pointerEvents: "none",
            }}
          >
            {caption}
          </div>
        )}

        <button
          type="button"
          onClick={handleToggleMimo}
          title={
            isActive
              ? "MIMO AI ON (Tap to turn OFF)"
              : "MIMO AI OFF (Tap to turn ON)"
          }
          aria-label="MIMO AI Robot"
          data-mimo-state={isActive ? "on" : "off"}
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "20px",
            border: `2px solid ${eyeColor}`,
            background: "linear-gradient(145deg, #ffffff, #e2e8f0)",
            boxShadow: `0 12px 28px ${eyeColor}40, inset 0 2px 4px #ffffff`,
            cursor: "pointer",
            display: "grid",
            placeItems: "center",
            position: "relative",
            transform: facingRight ? "scaleX(1)" : "scaleX(-1)",
            animation: isActive
              ? "mimoFloat 2.4s ease-in-out infinite"
              : "none",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: "-9px",
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: eyeColor,
              boxShadow: `0 0 10px ${eyeColor}`,
            }}
          />

          <div
            style={{
              width: "38px",
              height: "24px",
              borderRadius: "10px",
              background: "#0f172a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "7px",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "9px",
                borderRadius: "999px",
                background: eyeColor,
                boxShadow: `0 0 10px ${eyeColor}`,
                transition: "all 0.25s ease",
              }}
            />
            <span
              style={{
                width: "7px",
                height: "9px",
                borderRadius: "999px",
                background: eyeColor,
                boxShadow: `0 0 10px ${eyeColor}`,
                transition: "all 0.25s ease",
              }}
            />
          </div>

          <span
            className="font-mono"
            style={{
              position: "absolute",
              bottom: "-18px",
              left: "50%",
              transform: `translateX(-50%) ${facingRight ? "" : "scaleX(-1)"}`,
              fontSize: "0.6rem",
              fontWeight: 800,
              color: eyeColor,
              background: "rgba(255,255,255,0.94)",
              padding: "0.05rem 0.38rem",
              borderRadius: "999px",
              border: `1px solid ${eyeColor}55`,
              whiteSpace: "nowrap",
            }}
          >
            {isActive ? "MIMO ON" : "MIMO OFF"}
          </span>
        </button>
      </div>

      <style>{`
        @keyframes mimoFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </>
  );
}
