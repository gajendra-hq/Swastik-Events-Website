import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 10,
        padding: '2rem 0',
        borderTop: '1px solid var(--border-glass)',
        background: 'var(--bg-footer)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div
        className="section-container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          <span className="font-display" style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
            Swastik <span style={{ color: 'var(--rose)' }}>Events</span>
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            • Spatial 3D Event Platform
          </span>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="btn-ghost"
          style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
        >
          <span>Top</span>
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
