import React, { useState, useEffect } from "react";
import { PlusCircle, Sun, Moon, Wallet } from "lucide-react";

const NAV_PAGES = [
  { id: "home", label: "Home", hash: "#/" },
  { id: "events", label: "Events", hash: "#/events" },
  { id: "about", label: "About", hash: "#/about" },
  { id: "registration", label: "Registration", hash: "#/registration" },
  { id: "contact", label: "Contact", hash: "#/contact" },
];

export default function Navbar({
  activePage,
  onNavigate,
  onOpenHost,
  onOpenPasses,
  passCount = 0,
  isLightTheme,
  onToggleTheme,
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: "0.85rem",
        left: "50%",
        transform: "translateX(-50%)",
        width: "min(1400px, calc(100% - 2rem))",
        zIndex: 50,
      }}
    >
      <nav
        className={`nav-main-bar ${scrolled ? "glass-panel-strong" : "glass-panel"}`}
        style={{
          borderRadius: "999px",
          padding: "0.6rem 1.25rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
        }}
      >
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
          className="nav-brand-lockup"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6rem",
            textDecoration: "none",
            color: "var(--text-primary)",
            flexShrink: 0,
          }}
        >
          <img
            src="./images/swastik_logo.png"
            alt="Swastik Events Logo"
            className="nav-brand-img"
            style={{
              width: "28px",
              height: "28px",
              objectFit: "contain",
              display: "block",
            }}
          />
          <span
            className="font-display nav-brand-text"
            style={{
              fontWeight: 800,
              fontSize: "1.1rem",
              letterSpacing: "0.02em",
              whiteSpace: "nowrap",
            }}
          >
            Swastik <span style={{ color: "var(--indigo)" }}>Events</span>
          </span>
        </a>

        {/* 5-Page Switcher */}
        <div
          className="nav-links-desktop"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.2rem",
            background: "var(--pill-bg)",
            padding: "0.26rem",
            borderRadius: "999px",
          }}
        >
          {NAV_PAGES.map((item) => {
            const active = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.hash}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                style={{
                  padding: "0.42rem 0.82rem",
                  borderRadius: "999px",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s ease",
                  background: active ? "var(--grad-brand)" : "transparent",
                  color: active ? "#ffffff" : "var(--text-secondary)",
                }}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div
          className="nav-actions"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            flexShrink: 0,
          }}
        >
          {/* Compact Icon-Only Sun / Half-Moon Theme Toggle */}
          <button
            type="button"
            className="nav-icon-btn"
            onClick={onToggleTheme}
            title={
              isLightTheme ? "Switch to Dark Theme" : "Switch to Light Theme"
            }
            aria-label={
              isLightTheme
                ? "Light Theme Active (Click for Dark)"
                : "Dark Theme Active (Click for Light)"
            }
            style={{
              width: "36px",
              height: "36px",
              minWidth: "36px",
              minHeight: "36px",
              padding: 0,
              flexShrink: 0,
              aspectRatio: "1 / 1",
              borderRadius: "50%",
              border: "1px solid var(--border-strong)",
              background: "var(--pill-bg)",
              color: isLightTheme ? "#f59e0b" : "#38bdf8",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
              transition: "all 0.22s ease",
            }}
          >
            {isLightTheme ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* My Passes Digital Wallet */}
          <button
            type="button"
            className="nav-icon-btn"
            onClick={onOpenPasses}
            title="My Booked Passes"
            aria-label="Open My Passes Wallet"
            style={{
              height: "36px",
              padding: passCount > 0 ? "0 0.7rem" : "0",
              minWidth: "36px",
              borderRadius: "999px",
              border: "1px solid var(--border-strong)",
              background:
                passCount > 0 ? "rgba(99, 102, 241, 0.14)" : "var(--pill-bg)",
              color: passCount > 0 ? "var(--indigo)" : "var(--text-secondary)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.35rem",
              fontSize: "0.78rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <Wallet size={15} />
            {passCount > 0 && <span>{passCount}</span>}
          </button>

          <button
            type="button"
            onClick={onOpenHost}
            className="btn-primary nav-host-btn"
            style={{
              padding: "0.52rem 1.05rem",
              fontSize: "0.84rem",
            }}
          >
            <PlusCircle size={15} />
            <span>
              Host<span className="nav-host-extra"> Event</span>
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile 5-Page Bar */}
      <div
        className="nav-links-mobile glass-panel"
        style={{
          marginTop: "0.5rem",
          borderRadius: "999px",
          padding: "0.35rem",
          display: "none",
          justifyContent: "space-around",
          gap: "0.2rem",
        }}
      >
        {NAV_PAGES.map((item) => {
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              style={{
                border: "none",
                padding: "0.4rem 0.65rem",
                borderRadius: "999px",
                fontSize: "0.75rem",
                fontWeight: 600,
                cursor: "pointer",
                background: active ? "var(--grad-brand)" : "transparent",
                color: active ? "#ffffff" : "var(--text-secondary)",
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 1060px) {
          .nav-links-desktop {
            display: none !important;
          }
          .nav-links-mobile {
            display: flex !important;
            flex-wrap: wrap;
          }
        }
        @media (max-width: 560px) {
          .nav-main-bar {
            padding: 0.45rem 0.65rem !important;
            gap: 0.35rem !important;
          }
          .nav-brand-lockup {
            gap: 0.4rem !important;
          }
          .nav-brand-img {
            width: 22px !important;
            height: 22px !important;
          }
          .nav-brand-text {
            font-size: 0.94rem !important;
          }
          .nav-actions {
            gap: 0.35rem !important;
          }
          .nav-icon-btn {
            width: 31px !important;
            height: 31px !important;
            min-width: 31px !important;
            min-height: 31px !important;
          }
          .nav-host-extra {
            display: none;
          }
          .nav-host-btn {
            padding: 0.42rem 0.68rem !important;
            font-size: 0.76rem !important;
            white-space: nowrap;
          }
          .nav-links-mobile button {
            padding: 0.36rem 0.46rem !important;
            font-size: 0.72rem !important;
          }
        }
      `}</style>
    </header>
  );
}
