import React, { useMemo, useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { FLOATING_THOUGHTS } from '../data/initialData';

const WHEEL_ITEMS = [
  { label: 'Vision', angle: -90 },
  { label: 'Today', angle: -30 },
  { label: 'Habits', angle: 30 },
  { label: 'Goals', angle: 90 },
  { label: 'To-do', angle: 150 },
  { label: 'Journal', angle: 210 },
];

export default function CosmicIntro({ onBegin, onSkipToApp }) {
  const [stage, setStage] = useState('cloud'); // 'cloud' | 'vortex' | 'mandala'

  // Deterministic pseudo-random positions for floating thoughts (clamped to avoid edge clipping)
  const thoughts = useMemo(() => {
    return FLOATING_THOUGHTS.map((text, i) => {
      const seed1 = ((i * 73 + 19) % 72) + 14; // 14%..86%
      const seed2 = ((i * 47 + 31) % 74) + 14; // 14%..88%
      const size = 11.5 + (i % 4) * 2;
      const opacity = 0.48 + (i % 4) * 0.14;
      const delay = (i % 7) * 0.4;
      const angle = (i / FLOATING_THOUGHTS.length) * 360;
      return { text, x: seed1, y: seed2, size, opacity, delay, angle };
    });
  }, []);

  const stars = useMemo(() => {
    return Array.from({ length: 48 }, (_, i) => ({
      x: ((i * 83 + 13) % 96) + 2,
      y: ((i * 59 + 29) % 94) + 3,
      size: (i % 3) + 1.5,
      opacity: 0.25 + (i % 5) * 0.12,
      delay: (i % 6) * 0.5,
    }));
  }, []);

  useEffect(() => {
    if (stage === 'vortex') {
      const timer = setTimeout(() => {
        setStage('mandala');
      }, 1350);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const handleGather = () => {
    if (stage === 'cloud') {
      setStage('vortex');
    }
  };

  return (
    <div
      onClick={stage === 'cloud' ? handleGather : undefined}
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: stage === 'cloud' ? 'pointer' : 'default',
        padding: '24px',
      }}
    >
      {/* Twinkling background stardust */}
      {stars.map((s, idx) => (
        <span
          key={idx}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            borderRadius: '50%',
            background: 'var(--accent)',
            opacity: stage === 'cloud' ? s.opacity * 0.45 : s.opacity,
            boxShadow: '0 0 8px var(--accent-glow)',
            transition: 'opacity 1s ease',
            animation: `floatSlow ${4 + (idx % 4)}s ease-in-out ${s.delay}s infinite`,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Top hint pill during cloud stage */}
      {stage === 'cloud' && (
        <div
          className="fade-in-up"
          style={{
            position: 'fixed',
            top: 26,
            zIndex: 10,
            background: 'rgba(20, 12, 18, 0.42)',
            border: '1px solid var(--border-strong)',
            backdropFilter: 'blur(14px)',
            padding: '8px 18px',
            borderRadius: '999px',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <Sparkles size={13} />
          Too many thoughts in your head? Click anywhere to gather them.
        </div>
      )}

      {/* Floating Thought Cloud -> Swirls into center vortex */}
      {stage !== 'mandala' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
          }}
        >
          {thoughts.map((t, idx) => {
            const isVortex = stage === 'vortex';
            return (
              <span
                key={idx}
                style={{
                  position: 'absolute',
                  left: isVortex ? '50%' : `${t.x}%`,
                  top: isVortex ? '50%' : `${t.y}%`,
                  fontSize: `${t.size}px`,
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                  opacity: isVortex ? 0 : t.opacity,
                  whiteSpace: 'nowrap',
                  textShadow: '0 2px 14px rgba(0,0,0,0.28)',
                  transform: isVortex
                    ? `translate(-50%, -50%) rotate(${t.angle + 540}deg) scale(0.15)`
                    : 'translate(-50%, -50%) rotate(0deg) scale(1)',
                  transition:
                    'left 1.25s cubic-bezier(0.55, 0.05, 0.35, 0.95), top 1.25s cubic-bezier(0.55, 0.05, 0.35, 0.95), transform 1.25s cubic-bezier(0.55, 0.05, 0.35, 0.95), opacity 1.1s ease',
                  animation:
                    stage === 'cloud'
                      ? `floatSlow ${4.5 + (idx % 3)}s ease-in-out ${t.delay}s infinite`
                      : 'none',
                }}
              >
                {t.text}
              </span>
            );
          })}
        </div>
      )}

      {/* Luminous Vortex Ring during transition */}
      {stage === 'vortex' && (
        <div
          style={{
            width: 240,
            height: 240,
            borderRadius: '50%',
            border: '2px solid var(--accent)',
            boxShadow: '0 0 80px var(--accent-glow), inset 0 0 60px var(--accent-glow)',
            animation: 'pulseGlow 0.9s ease-in-out infinite',
            transform: 'scale(1.08)',
            transition: 'all 0.8s ease',
          }}
        />
      )}

      {/* Mandala Wheel & Hero Reveal */}
      {stage === 'mandala' && (
        <div
          className="fade-in-up"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            maxWidth: 580,
            zIndex: 5,
          }}
        >
          {/* 6-Slice Glowing Wheel */}
          <div
            style={{
              position: 'relative',
              width: 'min(290px, 76vw)',
              height: 'min(290px, 76vw)',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.05) 62%, transparent 72%)',
              border: '1px solid var(--border-strong)',
              animation: 'pulseGlow 4.5s ease-in-out infinite',
              marginBottom: 34,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Radial Spokes SVG */}
            <svg
              viewBox="0 0 290 290"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            >
              <circle
                cx="145"
                cy="145"
                r="142"
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="1"
              />
              <circle
                cx="145"
                cy="145"
                r="76"
                fill="none"
                stroke="var(--border)"
                strokeWidth="0.8"
                strokeDasharray="3 4"
              />
              {[0, 60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const x2 = 145 + 142 * Math.cos(rad);
                const y2 = 145 + 142 * Math.sin(rad);
                return (
                  <line
                    key={deg}
                    x1="145"
                    y1="145"
                    x2={x2}
                    y2={y2}
                    stroke="var(--border)"
                    strokeWidth="1"
                  />
                );
              })}
              <circle cx="145" cy="145" r="5" fill="var(--accent)" />
            </svg>

            {/* 6 Labels positioned around the wheel */}
            {WHEEL_ITEMS.map((item) => {
              const rad = (item.angle * Math.PI) / 180;
              const pctX = 50 + 34 * Math.cos(rad);
              const pctY = 50 + 34 * Math.sin(rad);
              return (
                <span
                  key={item.label}
                  className="serif"
                  style={{
                    position: 'absolute',
                    left: `${pctX}%`,
                    top: `${pctY}%`,
                    transform: 'translate(-50%, -50%)',
                    fontSize: 'clamp(15px, 3.8vw, 18px)',
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    letterSpacing: '0.02em',
                    textShadow: '0 2px 12px rgba(0,0,0,0.35)',
                  }}
                >
                  {item.label}
                </span>
              );
            })}
          </div>

          <span className="micro-label" style={{ marginBottom: 12 }}>
            PROJECT ME
          </span>

          <h1
            className="serif"
            style={{
              fontSize: 'clamp(28px, 4.2vw, 40px)',
              fontWeight: 500,
              lineHeight: 1.18,
              marginBottom: 16,
              color: 'var(--text-primary)',
            }}
          >
            You are the author, the architect{' '}
            <span className="serif-italic" style={{ color: 'var(--accent)' }}>
              and the greatest project
            </span>{' '}
            of your life.
          </h1>

          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
              maxWidth: 490,
              marginBottom: 28,
            }}
          >
            Everything that lives in your head — tasks, habits, goals, thoughts,
            your self-care path — finds its place here. Leave room for rest, and
            remember: time is the most precious thing you own. Treat it gently.
          </p>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button
              className="pill-btn pill-btn-primary"
              onClick={onBegin}
              style={{ padding: '12px 34px', fontSize: '14px' }}
            >
              Begin
            </button>
            {onSkipToApp && (
              <button
                className="pill-btn pill-btn-ghost"
                onClick={onSkipToApp}
                style={{ padding: '12px 20px', fontSize: '13px' }}
              >
                Open planner
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
