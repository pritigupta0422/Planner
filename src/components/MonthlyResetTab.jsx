import React, { useState } from 'react';
import { Check, Plus, RefreshCw, Sparkles } from 'lucide-react';
import { DEFAULT_RESET_CHECKLIST } from '../data/initialData';

export default function MonthlyResetTab({ data, onUpdateData }) {
  const [now] = useState(() => new Date());
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthLabel = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const resets = data.monthlyResets || {};
  const currentReset = resets[monthKey] || {
    checklist: DEFAULT_RESET_CHECKLIST.map((label, i) => ({
      id: `rs_${i}`,
      label,
      done: false,
    })),
    biggestWin: '',
    lettingGo: '',
    nextIntention: '',
  };

  const [newStep, setNewStep] = useState('');

  const saveReset = (patch) => {
    onUpdateData((prev) => ({
      ...prev,
      monthlyResets: {
        ...(prev.monthlyResets || {}),
        [monthKey]: {
          ...currentReset,
          ...patch,
        },
      },
    }));
  };

  const toggleStep = (id) => {
    saveReset({
      checklist: currentReset.checklist.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      ),
    });
  };

  const handleAddStep = (e) => {
    e.preventDefault();
    if (!newStep.trim()) return;
    saveReset({
      checklist: [
        ...currentReset.checklist,
        { id: `rs_${Date.now()}`, label: newStep.trim(), done: false },
      ],
    });
    setNewStep('');
  };

  const doneCount = currentReset.checklist.filter((c) => c.done).length;

  return (
    <div className="fade-in-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
        <div>
          <span className="micro-label">PROJECT ME · MONTHLY RESET</span>
          <h1 className="serif" style={{ fontSize: 38, fontWeight: 500, marginTop: 4 }}>
            {monthLabel} <span className="serif-italic" style={{ color: 'var(--accent)' }}>gentle reset</span>
          </h1>
        </div>
        <span className="micro-label">
          <RefreshCw size={12} style={{ marginRight: 6, verticalAlign: 'middle' }} />
          {doneCount} OF {currentReset.checklist.length} COMPLETE
        </span>
      </div>

      <div
        className="reset-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
          gap: 18,
          alignItems: 'start',
        }}
      >
        {/* Left: Monthly Reset Checklist */}
        <div className="glass-card" style={{ padding: '22px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span className="micro-label">RESET RITUAL CHECKLIST</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {currentReset.checklist.map((item) => (
              <button
                key={item.id}
                onClick={() => toggleStep(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '11px 14px',
                  borderRadius: 12,
                  background: item.done ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.08)',
                  border: '1px solid var(--border)',
                  textAlign: 'left',
                }}
              >
                <span className={`check-circle ${item.done ? 'checked' : ''}`}>
                  {item.done && <Check size={11} strokeWidth={3} />}
                </span>
                <span
                  style={{
                    fontSize: 13.5,
                    color: item.done ? 'var(--text-muted)' : 'var(--text-primary)',
                    textDecoration: item.done ? 'line-through' : 'none',
                  }}
                >
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          <form onSubmit={handleAddStep} style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <input
              className="input-glass"
              style={{ flex: 1 }}
              placeholder="Add your own reset step..."
              value={newStep}
              onChange={(e) => setNewStep(e.target.value)}
            />
            <button type="submit" className="pill-btn pill-btn-ghost" style={{ padding: '8px 14px' }}>
              <Plus size={14} /> Add
            </button>
          </form>
        </div>

        {/* Right: Monthly Reflection & Intentions */}
        <div className="glass-card" style={{ padding: '22px 22px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="micro-label">CLOSE &amp; RENEW</span>
            <Sparkles size={13} color="var(--accent)" />
          </div>

          <div>
            <label className="serif-italic" style={{ fontSize: 18, color: 'var(--accent)', display: 'block', marginBottom: 6 }}>
              What am I proudest of this month?
            </label>
            <textarea
              className="input-glass"
              rows={3}
              style={{ width: '100%', resize: 'vertical' }}
              placeholder="Big or small, it counts..."
              value={currentReset.biggestWin}
              onChange={(e) => saveReset({ biggestWin: e.target.value })}
            />
          </div>

          <div>
            <label className="serif-italic" style={{ fontSize: 18, color: 'var(--accent)', display: 'block', marginBottom: 6 }}>
              What am I leaving behind?
            </label>
            <textarea
              className="input-glass"
              rows={3}
              style={{ width: '100%', resize: 'vertical' }}
              placeholder="Habits, worries, or clutter to let go of..."
              value={currentReset.lettingGo}
              onChange={(e) => saveReset({ lettingGo: e.target.value })}
            />
          </div>

          <div>
            <label className="serif-italic" style={{ fontSize: 18, color: 'var(--accent)', display: 'block', marginBottom: 6 }}>
              My main intention for next month
            </label>
            <textarea
              className="input-glass"
              rows={3}
              style={{ width: '100%', resize: 'vertical' }}
              placeholder="How do I want next month to feel?"
              value={currentReset.nextIntention}
              onChange={(e) => saveReset({ nextIntention: e.target.value })}
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .reset-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
