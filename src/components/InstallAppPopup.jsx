import React, { useState } from 'react';
import { Download, Monitor, Share, Smartphone, X } from 'lucide-react';

function getPlatformHint() {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  if (/Safari/i.test(ua) && !/Chrome|Chromium|Edg/i.test(ua)) return 'safari-mac';
  return 'desktop';
}

export default function InstallAppPopup({ deferredPrompt, onInstalled, onClose }) {
  const [showGuide, setShowGuide] = useState(false);
  const [installing, setInstalling] = useState(false);
  const platform = getPlatformHint();

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      setInstalling(true);
      try {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice?.outcome === 'accepted') {
          onInstalled();
          return;
        }
      } catch {
        // Fallback to manual instructions if prompt fails
      } finally {
        setInstalling(false);
      }
    }
    setShowGuide(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Add Project Me as a Web App"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: 'rgba(10, 6, 12, 0.56)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18,
      }}
      onClick={onClose}
    >
      <div
        className="glass-card fade-in-up"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: 420,
          width: '100%',
          padding: '26px 24px 22px',
          position: 'relative',
          textAlign: 'center',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close install popup"
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            color: 'var(--text-muted)',
            padding: 6,
            borderRadius: '50%',
          }}
        >
          <X size={18} />
        </button>

        {/* Custom Project Me Logo */}
        <img
          src="/logo.svg"
          alt="Project Me App Logo"
          style={{
            width: 72,
            height: 72,
            borderRadius: 18,
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.35)',
            margin: '0 auto 14px',
            display: 'block',
          }}
        />

        <span className="micro-label">ADD AS WEB APP</span>
        <h2 className="serif" style={{ fontSize: 28, fontWeight: 500, marginTop: 6, lineHeight: 1.18 }}>
          Keep <span className="serif-italic" style={{ color: 'var(--accent)' }}>Project Me</span> on your device
        </h2>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55, marginTop: 8 }}>
          Install this planner as a standalone web app for full-screen focus, offline access, and one-tap opening on phone, tablet, or desktop.
        </p>

        {showGuide && (
          <div
            style={{
              marginTop: 16,
              padding: '12px 14px',
              borderRadius: 14,
              background: 'rgba(0, 0, 0, 0.22)',
              border: '1px solid var(--border)',
              textAlign: 'left',
              fontSize: 12.5,
              color: 'var(--text-secondary)',
              lineHeight: 1.55,
            }}
          >
            {platform === 'ios' && (
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Share size={14} color="var(--accent)" /> On iPhone / iPad (Safari):
                </div>
                1. Tap the <strong>Share</strong> button in your browser bar.<br />
                2. Scroll down and tap <strong>&ldquo;Add to Home Screen&rdquo;</strong> → <strong>Add</strong>.
              </div>
            )}
            {platform === 'android' && (
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Smartphone size={14} color="var(--accent)" /> On Android (Chrome / Edge):
                </div>
                1. Tap the <strong>⋮ menu</strong> in the top-right corner.<br />
                2. Tap <strong>&ldquo;Add to Home screen&rdquo;</strong> or <strong>&ldquo;Install app&rdquo;</strong>.
              </div>
            )}
            {platform === 'safari-mac' && (
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Monitor size={14} color="var(--accent)" /> On Mac (Safari):
                </div>
                Click <strong>File → Add to Dock…</strong> in the top menu bar.
              </div>
            )}
            {platform === 'desktop' && (
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Monitor size={14} color="var(--accent)" /> On Desktop (Chrome / Edge):
                </div>
                Click the <strong>Install icon</strong> in the right side of your address bar (or open browser menu <strong>⋮ → Cast, save, and share → Install Project Me</strong>).
              </div>
            )}
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 20, flexWrap: 'wrap' }}>
          <button
            className="pill-btn pill-btn-primary"
            onClick={handleInstallClick}
            disabled={installing}
            style={{ flex: '1 1 170px' }}
          >
            <Download size={14} />
            {installing ? 'Opening prompt…' : 'Add as Web App'}
          </button>
          <button
            className="pill-btn pill-btn-ghost"
            onClick={onClose}
            style={{ flex: '0 1 auto', padding: '10px 18px' }}
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
