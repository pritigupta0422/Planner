import React from 'react';
import { Sparkles } from 'lucide-react';

export default function LoadingScreen({ fading }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
        background: 'var(--bg-gradient)',
        backdropFilter: 'blur(32px)',
        opacity: fading ? 0 : 1,
        pointerEvents: fading ? 'none' : 'auto',
        transition: 'opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: 68,
          height: 68,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.12)',
            borderTopColor: 'var(--accent)',
            animation: 'appleSpin 0.9s cubic-bezier(0.55, 0.15, 0.45, 0.85) infinite',
          }}
        />
        <Sparkles size={22} color="var(--accent)" />
      </div>

      <div style={{ textAlign: 'center' }}>
        <div className="micro-label" style={{ letterSpacing: '0.2em' }}>
          PROJECT ME
        </div>
        <div className="serif-italic" style={{ fontSize: 18, color: 'var(--text-secondary)', marginTop: 4 }}>
          Preparing your quiet space…
        </div>
      </div>
    </div>
  );
}
