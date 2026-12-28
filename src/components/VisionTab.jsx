import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { getLast7Days, getTodayKey } from '../data/initialData';

const CATEGORIES = ['Health', 'Travel', 'Life', 'Money', 'Creative'];
const CAT_COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'];

function CircleRing({ percent, size = 56, stroke = 5, color = 'var(--accent)' }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.min(100, Math.max(0, percent)) / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', flexShrink: 0 }}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
      />
    </svg>
  );
}

export default function VisionTab({ data, onToggleHabit, onNavigate }) {
  const [now] = useState(() => new Date());
  const year = now.getFullYear();
  const endOfYear = new Date(year, 11, 31);
  const daysLeft = Math.max(0, Math.ceil((endOfYear - now) / (1000 * 60 * 60 * 24)));
  const weeksLeft = Math.ceil(daysLeft / 7);
  const todayKey = getTodayKey(now);
  const last7Days = getLast7Days();
  const history = data.historyByDate || {};

  const tasksDoneToday = data.todayTasks.filter((t) => t.done).length;
  const totalTasksToday = data.todayTasks.length;

  const habitsDoneToday = data.habits.filter((h) => h.doneToday).length;
  const habitRateToday = data.habits.length
    ? Math.round((habitsDoneToday / data.habits.length) * 100)
    : 0;

  // Build real 7-day series from historyByDate (with today's live state overriding todayKey)
  const weekSeries = last7Days.map((day) => {
    if (day.dateKey === todayKey) {
      return {
        ...day,
        tasksDone: tasksDoneToday,
        tasksTotal: totalTasksToday,
        habitRate: habitRateToday,
        energy: data.energyToday,
        hasData: true,
      };
    }
    const rec = history[day.dateKey];
    if (!rec) {
      return {
        ...day,
        tasksDone: 0,
        tasksTotal: 0,
        habitRate: 0,
        energy: 0,
        hasData: false,
      };
    }
    return {
      ...day,
      tasksDone: rec.tasksDone || 0,
      tasksTotal: rec.tasksTotal || 0,
      habitRate: rec.habitsTotal ? Math.round(((rec.habitsDone || 0) / rec.habitsTotal) * 100) : 0,
      energy: typeof rec.energy === 'number' ? rec.energy : 0,
      hasData: true,
    };
  });

  const weeklyDoneSum = weekSeries.reduce((s, d) => s + d.tasksDone, 0);
  const weeklyTotalSum = weekSeries.reduce((s, d) => s + d.tasksTotal, 0);
  const tasksWeekPct = weeklyTotalSum > 0 ? Math.round((weeklyDoneSum / weeklyTotalSum) * 100) : 0;

  const loggedEnergyDays = weekSeries.filter((d) => d.hasData && d.energy > 0);
  const avgEnergy = loggedEnergyDays.length
    ? Math.round(loggedEnergyDays.reduce((s, d) => s + d.energy, 0) / loggedEnergyDays.length)
    : data.energyToday;

  // Total tasks completed across all recorded history
  const totalAllTimeTasksDone =
    Object.entries(history).reduce(
      (sum, [k, rec]) => sum + (k === todayKey ? 0 : rec.tasksDone || 0),
      0
    ) + tasksDoneToday;

  // Habits area chart points
  const chartW = 260;
  const chartH = 92;
  const pts = weekSeries.map((d, i) => {
    const x = 14 + (i / 6) * (chartW - 28);
    const y = chartH - 12 - (d.habitRate / 100) * (chartH - 26);
    return { x, y, val: d.habitRate, hasData: d.hasData };
  });
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x} ${chartH - 10} L ${pts[0].x} ${chartH - 10} Z`;

  // Category goal stats
  const catStats = CATEGORIES.map((cat, idx) => {
    const list = data.goals.filter((g) => g.category === cat);
    const avg = list.length
      ? Math.round(list.reduce((s, g) => s + g.progress, 0) / list.length)
      : 0;
    return { cat, count: list.length, avg, color: CAT_COLORS[idx] };
  });

  // Habits grouped by category
  const habitGroups = data.habits.reduce((acc, h) => {
    const c = h.category || 'Daily';
    if (!acc[c]) acc[c] = [];
    acc[c].push(h);
    return acc;
  }, {});

  return (
    <div className="fade-in-up">
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <span className="micro-label">PROJECT ME · VISION</span>
        <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
          {data.userName ? `Welcome, ${data.userName} — your real progress` : 'Your real progress, updated as you live it'}
        </p>
        <h1 className="serif" style={{ fontSize: 'clamp(28px, 3.5vw, 38px)', fontWeight: 500, marginTop: 2 }}>
          Become who <span className="serif-italic" style={{ color: 'var(--accent)' }}>you choose to be</span>.
        </h1>
      </div>

      {/* Main Layout: Bento Left + All Habits Right */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 265px',
          gap: 16,
          alignItems: 'stretch',
        }}
        className="vision-layout"
      >
        {/* Left Bento Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))',
            gap: 16,
          }}
        >
          {/* Tasks This Week */}
          <div className="glass-card" style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span className="micro-label">TASKS THIS WEEK</span>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>
                  <strong style={{ color: 'var(--text-primary)', fontSize: 20 }}>{weeklyDoneSum}</strong> of {weeklyTotalSum} done
                </div>
              </div>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CircleRing percent={tasksWeekPct} size={54} stroke={5} />
                <span style={{ position: 'absolute', fontSize: 11, fontWeight: 600 }}>{tasksWeekPct}%</span>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, marginTop: 18, alignItems: 'end', height: 52 }}>
              {weekSeries.map((d) => {
                const h = d.tasksTotal > 0 ? Math.max(14, Math.round((d.tasksDone / d.tasksTotal) * 100)) : d.tasksDone > 0 ? 100 : 8;
                return (
                  <div key={d.dateKey} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }} title={`${d.label}: ${d.tasksDone}/${d.tasksTotal}`}>
                    <div
                      style={{
                        width: '100%',
                        height: 36,
                        borderRadius: 6,
                        background: 'rgba(255,255,255,0.06)',
                        display: 'flex',
                        alignItems: 'flex-end',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: '100%',
                          height: `${h}%`,
                          background: d.isToday ? 'var(--accent)' : d.tasksDone > 0 ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.08)',
                          borderRadius: 6,
                          transition: 'height 0.4s ease',
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 10, color: d.isToday ? 'var(--accent)' : 'var(--text-muted)', fontWeight: d.isToday ? 600 : 400 }}>{d.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Habits This Week */}
          <div className="glass-card" style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="micro-label">HABITS THIS WEEK</span>
              <span style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>{habitRateToday}% today</span>
            </div>
            <svg viewBox={`0 0 ${chartW} ${chartH}`} style={{ width: '100%', height: 105, marginTop: 10 }}>
              <defs>
                <linearGradient id="habitArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <path d={areaPath} fill="url(#habitArea)" />
              <path d={linePath} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
              {pts.map((p, idx) => (
                <circle
                  key={idx}
                  cx={p.x}
                  cy={p.y}
                  r={p.hasData ? '3.4' : '2.2'}
                  fill={p.hasData ? 'var(--btn-bg)' : 'var(--border-strong)'}
                />
              ))}
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 6px' }}>
              {weekSeries.map((d) => (
                <span key={d.dateKey} style={{ fontSize: 10, color: d.isToday ? 'var(--accent)' : 'var(--text-muted)' }}>
                  {d.label}
                </span>
              ))}
            </div>
          </div>

          {/* Year in Numbers */}
          <div className="glass-card" style={{ padding: '18px 20px' }}>
            <span className="micro-label">{year} IN NUMBERS</span>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 10,
                marginTop: 12,
              }}
            >
              {[
                { val: daysLeft, label: 'Days left' },
                { val: totalAllTimeTasksDone, label: 'Tasks done' },
                { val: `${habitRateToday}%`, label: 'Habit rate' },
                { val: data.goals.length, label: 'Active goals' },
                { val: data.journalEntries.length, label: 'Journal notes' },
                { val: `${avgEnergy}%`, label: 'Avg energy' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    background: 'rgba(0,0,0,0.14)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    padding: '10px 8px',
                    textAlign: 'center',
                  }}
                >
                  <div className="serif" style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.1 }}>
                    {stat.val}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Goals of the Year */}
          <div
            className="glass-card"
            style={{ padding: '18px 20px', cursor: 'pointer' }}
            onClick={() => onNavigate('goals')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span className="micro-label">GOALS OF THE YEAR</span>
              <span style={{ fontSize: 11, color: 'var(--accent)' }}>View all →</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {catStats.map((c) => (
                <div key={c.cat}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                    <span style={{ fontWeight: 500 }}>{c.cat}</span>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {c.avg}% · {c.count} {c.count === 1 ? 'goal' : 'goals'}
                    </span>
                  </div>
                  <div style={{ height: 5, borderRadius: 999, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${c.avg}%`,
                        height: '100%',
                        background: c.color,
                        borderRadius: 999,
                        transition: 'width 0.4s ease',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Energy */}
          <div className="glass-card" style={{ padding: '18px 20px' }}>
            <span className="micro-label">ENERGY</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
              <span className="serif" style={{ fontSize: 32, fontWeight: 600 }}>{avgEnergy}%</span>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Logged avg</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginTop: 14, alignItems: 'end', height: 68 }}>
              {weekSeries.map((d) => (
                <div key={d.dateKey} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }} title={`${d.label}: ${d.hasData ? `${d.energy}%` : 'No data'}`}>
                  <div
                    style={{
                      width: 14,
                      height: 48,
                      borderRadius: 999,
                      background: 'rgba(255,255,255,0.08)',
                      display: 'flex',
                      alignItems: 'flex-end',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: `${d.energy}%`,
                        borderRadius: 999,
                        background: d.isToday ? 'var(--accent)' : 'rgba(255,255,255,0.34)',
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 10, color: d.isToday ? 'var(--accent)' : 'var(--text-muted)' }}>{d.label}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 12 }}>
              Today&apos;s energy: {data.energyToday}% · Adjust anytime in Today
            </p>
          </div>

          {/* Life Balance */}
          <div className="glass-card" style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="micro-label">{year} LIFE BALANCE</span>
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                {weeksLeft} {weeksLeft === 1 ? 'WEEK' : 'WEEKS'} LEFT
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 14 }}>
              <svg viewBox="0 0 120 120" style={{ width: 112, height: 112, flexShrink: 0 }}>
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" strokeWidth="1" />
                <circle cx="60" cy="60" r="32" fill="none" stroke="var(--border)" strokeWidth="0.8" strokeDasharray="2 3" />
                {catStats.map((c, idx) => {
                  const angle = (-90 + idx * 72) * (Math.PI / 180);
                  const r = 14 + (c.avg / 100) * 36;
                  const x = 60 + r * Math.cos(angle);
                  const y = 60 + r * Math.sin(angle);
                  return (
                    <g key={c.cat}>
                      <line x1="60" y1="60" x2={x} y2={y} stroke={c.color} strokeWidth="3" strokeLinecap="round" opacity="0.85" />
                      <circle cx={x} cy={y} r="4" fill={c.color} />
                    </g>
                  );
                })}
                <circle cx="60" cy="60" r="4" fill="var(--btn-bg)" />
              </svg>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                {catStats.map((c) => (
                  <div key={c.cat} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11.5 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)' }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: c.color }} />
                      {c.cat}
                    </span>
                    <span style={{ fontWeight: 600 }}>{c.avg}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: All Habits Quick Check */}
        <div className="glass-card" style={{ padding: '18px 18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span className="micro-label">ALL HABITS</span>
            <Sparkles size={13} color="var(--accent)" />
          </div>

          {data.habits.length === 0 ? (
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              No habits yet. Add your daily habits in the Habits tab!
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {Object.entries(habitGroups).map(([group, items]) => (
                <div key={group}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>
                    {group}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {items.map((h) => (
                      <button
                        key={h.id}
                        onClick={() => onToggleHabit(h.id)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 9,
                          textAlign: 'left',
                          padding: '5px 6px',
                          borderRadius: 10,
                          background: h.doneToday ? 'rgba(255,255,255,0.06)' : 'transparent',
                        }}
                      >
                        <span className={`check-circle ${h.doneToday ? 'checked' : ''}`}>
                          {h.doneToday && <Check size={11} strokeWidth={3} />}
                        </span>
                        <span
                          style={{
                            fontSize: 12.5,
                            color: h.doneToday ? 'var(--text-muted)' : 'var(--text-primary)',
                            textDecoration: h.doneToday ? 'line-through' : 'none',
                          }}
                        >
                          {h.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .vision-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
