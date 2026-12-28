import React, { useState } from 'react';
import { Heart, Send, Sparkles, Trash2 } from 'lucide-react';
import { getLastNMonths, getTodayKey } from '../data/initialData';

export default function FutureSelfTab({ data, onAddFutureLetter, onDeleteFutureLetter }) {
  const [letterText, setLetterText] = useState('');

  const history = data.historyByDate || {};
  const todayKey = getTodayKey();
  const months = getLastNMonths(6);

  // Merge live today stats into a copy of history for accurate calculations
  const mergedHistory = {
    ...history,
    [todayKey]: {
      energy: data.energyToday,
      water: data.waterGlasses,
      tasksDone: data.todayTasks.filter((t) => t.done).length,
      tasksTotal: data.todayTasks.length,
      habitsDone: data.habits.filter((h) => h.doneToday).length,
      habitsTotal: data.habits.length,
    },
  };

  // Aggregate real metrics per month
  const monthlyStats = months.map((m) => {
    const entries = Object.entries(mergedHistory).filter(([dateKey]) =>
      dateKey.startsWith(m.monthKey)
    );
    const daysActive = entries.length;
    const tasksDone = entries.reduce((s, [, r]) => s + (r.tasksDone || 0), 0);
    const tasksTotal = entries.reduce((s, [, r]) => s + (r.tasksTotal || 0), 0);

    const habitRatios = entries
      .filter(([, r]) => (r.habitsTotal || 0) > 0)
      .map(([, r]) => ((r.habitsDone || 0) / r.habitsTotal) * 100);
    const habitRate = habitRatios.length
      ? Math.round(habitRatios.reduce((a, b) => a + b, 0) / habitRatios.length)
      : 0;

    const energyVals = entries
      .filter(([, r]) => typeof r.energy === 'number' && r.energy > 0)
      .map(([, r]) => r.energy);
    const avgEnergy = energyVals.length
      ? Math.round(energyVals.reduce((a, b) => a + b, 0) / energyVals.length)
      : 0;

    const journalCount = (data.journalEntries || []).filter((j) =>
      (j.date || '').startsWith(m.monthKey)
    ).length;

    return {
      ...m,
      daysActive,
      tasksDone,
      tasksTotal,
      habitRate,
      avgEnergy,
      journalCount,
    };
  });

  // All-time totals from real history
  const totalDays = Object.keys(mergedHistory).length;
  const totalTasksDone = Object.values(mergedHistory).reduce(
    (s, r) => s + (r.tasksDone || 0),
    0
  );
  const completedGoals = data.goals.filter((g) => g.progress >= 100).length;
  const avgGoalProgress = data.goals.length
    ? Math.round(data.goals.reduce((s, g) => s + g.progress, 0) / data.goals.length)
    : 0;

  // Monthly SVG chart (plotting habitRate & scaled tasksDone)
  const chartW = 540;
  const chartH = 140;
  const maxTasks = Math.max(1, ...monthlyStats.map((m) => m.tasksDone));
  const habitPts = monthlyStats.map((m, i) => {
    const x = 32 + (i / 5) * (chartW - 64);
    const y = chartH - 22 - (m.habitRate / 100) * (chartH - 44);
    return { x, y, val: m.habitRate, label: m.label, hasData: m.daysActive > 0 };
  });
  const habitPath = habitPts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const habitArea = `${habitPath} L ${habitPts[habitPts.length - 1].x} ${chartH - 20} L ${habitPts[0].x} ${chartH - 20} Z`;

  const handleSaveLetter = (e) => {
    e.preventDefault();
    if (!letterText.trim()) return;
    onAddFutureLetter(letterText.trim());
    setLetterText('');
  };

  const letters = data.futureLetters || [];

  return (
    <div className="fade-in-up">
      {/* Hero Quote Card */}
      <div
        className="glass-card"
        style={{
          padding: '28px 30px',
          marginBottom: 22,
          background:
            'radial-gradient(circle at 85% 20%, var(--accent-soft), transparent 55%), var(--surface)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <Heart size={14} color="var(--accent)" fill="var(--accent)" />
          <span className="micro-label">MY FUTURE SELF</span>
        </div>

        <h1
          className="serif-italic"
          style={{
            fontSize: 'clamp(26px, 3.6vw, 38px)',
            fontWeight: 500,
            lineHeight: 1.22,
            color: 'var(--text-primary)',
            maxWidth: 680,
          }}
        >
          &ldquo;She&apos;s becoming everything she once dreamed of. Keep going, sweetheart.&rdquo;
        </h1>

        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 12 }}>
          {data.userName
            ? `${data.userName}, every quiet day you show up is part of your story.`
            : 'Every quiet day you show up for yourself is part of your growth.'}
        </p>
      </div>

      {/* All-Time Real Growth Summary */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: 14,
          marginBottom: 22,
        }}
      >
        {[
          { label: 'DAYS SHOWED UP', val: totalDays, sub: 'Logged in your planner' },
          { label: 'TASKS COMPLETED', val: totalTasksDone, sub: 'Real actions taken' },
          { label: 'GOAL PROGRESS', val: `${avgGoalProgress}%`, sub: `${completedGoals} of ${data.goals.length} finished` },
          { label: 'JOURNAL PAGES', val: data.journalEntries.length, sub: 'Reflections saved' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card" style={{ padding: '16px 18px' }}>
            <span className="micro-label">{stat.label}</span>
            <div className="serif" style={{ fontSize: 34, fontWeight: 600, marginTop: 6, lineHeight: 1 }}>
              {stat.val}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 6 }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Monthly Growth Chart + Month-by-Month Breakdown */}
      <div
        className="future-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.25fr) minmax(0, 0.85fr)',
          gap: 18,
          alignItems: 'start',
        }}
      >
        {/* Left: 6-Month Growth Trend & Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="glass-card" style={{ padding: '20px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="micro-label">GROWTH OVER THE PAST 6 MONTHS</span>
              <span style={{ fontSize: 11.5, color: 'var(--accent)' }}>Habit consistency &amp; tasks</span>
            </div>

            <svg viewBox={`0 0 ${chartW} ${chartH}`} style={{ width: '100%', height: 150 }}>
              <defs>
                <linearGradient id="futureArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Task bars behind the curve */}
              {monthlyStats.map((m, i) => {
                const x = 32 + (i / 5) * (chartW - 64);
                const barH = m.tasksDone > 0 ? Math.max(8, (m.tasksDone / maxTasks) * 76) : 4;
                return (
                  <rect
                    key={m.monthKey}
                    x={x - 10}
                    y={chartH - 20 - barH}
                    width="20"
                    height={barH}
                    rx="5"
                    fill={m.isCurrent ? 'var(--accent-soft)' : 'rgba(255,255,255,0.08)'}
                  />
                );
              })}

              <path d={habitArea} fill="url(#futureArea)" />
              <path d={habitPath} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />

              {habitPts.map((p) => (
                <g key={p.label}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={p.hasData ? 4.2 : 2.5}
                    fill={p.hasData ? 'var(--btn-bg)' : 'var(--border-strong)'}
                  />
                  <text
                    x={p.x}
                    y={chartH - 4}
                    textAnchor="middle"
                    fill="var(--text-muted)"
                    fontSize="10"
                  >
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* Month-by-Month Real Breakdown */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {[...monthlyStats].reverse().map((m) => (
              <div
                key={m.monthKey}
                className="glass-card"
                style={{
                  padding: '16px 18px',
                  borderColor: m.isCurrent ? 'var(--accent)' : undefined,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span className="serif" style={{ fontSize: 20, fontWeight: 500 }}>{m.fullLabel}</span>
                  {m.isCurrent && (
                    <span
                      style={{
                        fontSize: 9.5,
                        padding: '2px 8px',
                        borderRadius: 999,
                        background: 'var(--accent-soft)',
                        color: 'var(--accent)',
                        fontWeight: 600,
                      }}
                    >
                      NOW
                    </span>
                  )}
                </div>

                {m.daysActive === 0 && m.journalCount === 0 ? (
                  <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    No days logged yet for this month.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Days active</span>
                      <strong style={{ color: 'var(--text-primary)' }}>{m.daysActive}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Tasks completed</span>
                      <strong style={{ color: 'var(--text-primary)' }}>{m.tasksDone}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Habit rate</span>
                      <strong style={{ color: 'var(--accent)' }}>{m.habitRate}%</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Avg energy</span>
                      <strong style={{ color: 'var(--text-primary)' }}>{m.avgEnergy}%</strong>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Letters to My Future Self */}
        <div className="glass-card" style={{ padding: '20px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="micro-label">NOTES TO MY FUTURE SELF</span>
            <Sparkles size={13} color="var(--accent)" />
          </div>

          <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Leave a reminder, promise, or kind note for the version of you opening this months from now.
          </p>

          <form onSubmit={handleSaveLetter} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <textarea
              className="input-glass"
              rows={4}
              placeholder="Dear future me..."
              value={letterText}
              onChange={(e) => setLetterText(e.target.value)}
              style={{ resize: 'vertical', lineHeight: 1.55 }}
            />
            <button type="submit" className="pill-btn pill-btn-primary" style={{ alignSelf: 'flex-end' }}>
              <Send size={13} /> Save note
            </button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
            {letters.length === 0 ? (
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Your saved notes to your future self will live here.
              </p>
            ) : (
              letters.map((l) => (
                <div
                  key={l.id}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: 'rgba(0,0,0,0.16)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span className="micro-label">{l.date}</span>
                    <button
                      onClick={() => onDeleteFutureLetter(l.id)}
                      style={{ color: 'var(--text-muted)' }}
                      title="Delete note"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                  <p className="serif-italic" style={{ fontSize: 16, lineHeight: 1.45, color: 'var(--text-primary)' }}>
                    &ldquo;{l.text}&rdquo;
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .future-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
