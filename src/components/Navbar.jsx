import React, { useState, useEffect } from 'react';
import { Ticket, PlusCircle, Sun, Moon } from 'lucide-react';

const NAV_PAGES = [
  { id: 'home', label: 'Home', hash: '#/' },
  { id: 'events', label: 'Events', hash: '#/events' },
  { id: 'about', label: 'About', hash: '#/about' },
  { id: 'registration', label: 'Registration', hash: '#/registration' },
  { id: 'contact', label: 'Contact', hash: '#/contact' },
];

export default function Navbar({
  activePage,
  onNavigate,
  onOpenBooking,
  onOpenHost,
  isLightTheme,
  onToggleTheme,
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: '1rem',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'min(1200px, calc(100% - 2rem))',
        zIndex: 50,
      }}
    >
      <nav
        className={scrolled ? 'glass-panel-strong' : 'glass-panel'}
        style={{
          borderRadius: '999px',
          padding: '0.65rem 1.35rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          style={{
            textDecoration: 'none',
            color: 'var(--text-primary)',
          }}
        >
          <span className="font-display" style={{ fontWeight: 800, fontSize: '1.12rem', letterSpacing: '0.03em' }}>
            Swastik <span style={{ color: 'var(--rose)' }}>Events</span>
          </span>
        </a>

        {/* 5-Page Switcher */}
        <div
          className="nav-links-desktop"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            background: 'var(--pill-bg)',
            padding: '0.3rem',
            borderRadius: '999px',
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
                  padding: '0.45rem 0.95rem',
                  borderRadius: '999px',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                  background: active ? 'var(--grad-brand)' : 'transparent',
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                  boxShadow: active ? '0 4px 14px rgba(249, 115, 22, 0.35)' : 'none',
                }}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          {/* Compact Icon-Only Sun / Half-Moon Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={isLightTheme ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
            aria-label={isLightTheme ? 'Light Theme Active (Click for Dark)' : 'Dark Theme Active (Click for Light)'}
            style={{
              width: '36px',
              height: '36px',
              minWidth: '36px',
              minHeight: '36px',
              padding: 0,
              flexShrink: 0,
              aspectRatio: '1 / 1',
              borderRadius: '50%',
              border: '1px solid var(--border-strong)',
              background: 'var(--pill-bg)',
              color: isLightTheme ? '#f97316' : '#38bdf8',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
            }}
          >
            {isLightTheme ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            onClick={onOpenHost}
            className="btn-ghost"
            style={{
              padding: '0.52rem 1rem',
              fontSize: '0.84rem',
              borderColor: 'rgba(249, 115, 22, 0.4)',
              color: 'var(--rose)',
            }}
          >
            <PlusCircle size={15} />
            <span>Host Event</span>
          </button>

          <button
            type="button"
            className="btn-primary"
            onClick={onOpenBooking}
            style={{ padding: '0.55rem 1.15rem', fontSize: '0.84rem' }}
          >
            <Ticket size={15} />
            <span>Book Pass</span>
          </button>
        </div>
      </nav>

      {/* Mobile 5-Page Bar */}
      <div
        className="nav-links-mobile glass-panel"
        style={{
          marginTop: '0.5rem',
          borderRadius: '999px',
          padding: '0.35rem',
          display: 'none',
          justifyContent: 'space-around',
          gap: '0.2rem',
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
                border: 'none',
                padding: '0.4rem 0.65rem',
                borderRadius: '999px',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                background: active ? 'var(--grad-brand)' : 'transparent',
                color: active ? '#ffffff' : 'var(--text-secondary)',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .nav-links-desktop {
            display: none !important;
          }
          .nav-links-mobile {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
