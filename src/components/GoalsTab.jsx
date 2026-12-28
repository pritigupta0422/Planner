import React, { useState } from 'react';
import { Check, Folder, Plus, Trash2 } from 'lucide-react';

const CATEGORIES = ['Health', 'Travel', 'Life', 'Money', 'Creative'];

function GoalRing({ percent }) {
  const size = 44;
  const stroke = 4;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.min(100, Math.max(0, percent)) / 100) * circ;
  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={stroke}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span style={{ position: 'absolute', fontSize: 10, fontWeight: 600 }}>{percent}%</span>
    </div>
  );
}

export default function GoalsTab({ data, onAddGoal, onToggleGoalStep, onAddGoalStep, onUpdateGoalProgress, onDeleteGoal }) {
  const [addingToCat, setAddingToCat] = useState(null);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalSubtitle, setNewGoalSubtitle] = useState('');
  const [stepInputs, setStepInputs] = useState({});

  const [now] = useState(() => new Date());
  const year = now.getFullYear();
  const startOfYear = new Date(year, 0, 1);
  const currentWeek = Math.min(52, Math.max(1, Math.ceil(((now - startOfYear) / 86400000 + 1) / 7)));
  const weeksLeft = 52 - currentWeek;

  const handleCreateGoal = (cat, e) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    onAddGoal({
      category: cat,
      title: newGoalTitle.trim(),
      subtitle: newGoalSubtitle.trim() || 'In progress',
    });
    setNewGoalTitle('');
    setNewGoalSubtitle('');
    setAddingToCat(null);
  };

  const handleAddStep = (goalId, e) => {
    e.preventDefault();
    const text = (stepInputs[goalId] || '').trim();
    if (!text) return;
    onAddGoalStep(goalId, text);
    setStepInputs((prev) => ({ ...prev, [goalId]: '' }));
  };

  return (
    <div className="fade-in-up">
      {/* Year + 52-Week Progress Grid */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 26,
        }}
      >
        <div>
          <h1 className="serif" style={{ fontSize: 48, fontWeight: 500, lineHeight: 1 }}>
            {year}
          </h1>
          <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap', maxWidth: 420, marginTop: 12 }}>
            {Array.from({ length: 52 }, (_, i) => {
              const passed = i < currentWeek;
              return (
                <span
                  key={i}
                  title={`Week ${i + 1}`}
                  style={{
                    width: 6,
                    height: 10,
                    borderRadius: 2,
                    background: passed ? 'var(--accent)' : 'rgba(255,255,255,0.14)',
                  }}
                />
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="micro-label">
            {weeksLeft} WEEKS LEFT · {data.goals.length} GOALS
          </span>
        </div>
      </div>

      {/* Category 2-Column Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
          gap: 18,
        }}
      >
        {CATEGORIES.map((cat) => {
          const catGoals = data.goals.filter((g) => g.category === cat);
          const avgPct = catGoals.length
            ? Math.round(catGoals.reduce((s, g) => s + g.progress, 0) / catGoals.length)
            : 0;

          return (
            <div key={cat} className="glass-card" style={{ padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* Category Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Folder size={17} color="var(--accent)" />
                  <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {cat}
                  </span>
                </div>
                <span className="micro-label">
                  {catGoals.length} {catGoals.length === 1 ? 'GOAL' : 'GOALS'} · {avgPct}%
                </span>
              </div>

              {/* Goals List */}
              {catGoals.map((goal) => (
                <div
                  key={goal.id}
                  style={{
                    padding: '14px 16px',
                    borderRadius: 14,
                    background: 'rgba(0,0,0,0.14)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <GoalRing percent={goal.progress} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14.5, fontWeight: 600 }}>{goal.title}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                        {goal.subtitle}
                      </div>
                    </div>
                    {(!goal.steps || goal.steps.length === 0) && onUpdateGoalProgress && (
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button
                          onClick={() => onUpdateGoalProgress(goal.id, Math.max(0, goal.progress - 10))}
                          title="Decrease 10%"
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: 8,
                            background: 'rgba(255,255,255,0.08)',
                            border: '1px solid var(--border)',
                            fontSize: 13,
                          }}
                        >
                          -
                        </button>
                        <button
                          onClick={() => onUpdateGoalProgress(goal.id, Math.min(100, goal.progress + 10))}
                          title="Increase 10%"
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: 8,
                            background: 'rgba(255,255,255,0.08)',
                            border: '1px solid var(--border)',
                            fontSize: 13,
                          }}
                        >
                          +
                        </button>
                      </div>
                    )}
                    <button
                      onClick={() => onDeleteGoal(goal.id)}
                      title="Delete goal"
                      style={{ color: 'var(--text-muted)', padding: 4 }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {/* Steps */}
                  {goal.steps && goal.steps.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12, paddingLeft: 8 }}>
                      {goal.steps.map((step) => (
                        <button
                          key={step.id}
                          onClick={() => onToggleGoalStep(goal.id, step.id)}
                          style={{ display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left' }}
                        >
                          <span
                            className={`check-circle ${step.done ? 'checked' : ''}`}
                            style={{ width: 15, height: 15 }}
                          >
                            {step.done && <Check size={9} strokeWidth={3} />}
                          </span>
                          <span
                            style={{
                              fontSize: 12.5,
                              color: step.done ? 'var(--text-muted)' : 'var(--text-secondary)',
                              textDecoration: step.done ? 'line-through' : 'none',
                            }}
                          >
                            {step.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Add Step */}
                  <form onSubmit={(e) => handleAddStep(goal.id, e)} style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                    <input
                      className="input-glass"
                      style={{ flex: 1, padding: '6px 10px', fontSize: 11.5 }}
                      placeholder="+ Add a step..."
                      value={stepInputs[goal.id] || ''}
                      onChange={(e) => setStepInputs((prev) => ({ ...prev, [goal.id]: e.target.value }))}
                    />
                  </form>
                </div>
              ))}

              {/* Add Goal to Category */}
              {addingToCat === cat ? (
                <form
                  onSubmit={(e) => handleCreateGoal(cat, e)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    padding: 12,
                    borderRadius: 12,
                    background: 'rgba(0,0,0,0.18)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <input
                    className="input-glass"
                    placeholder={`New ${cat.toLowerCase()} goal...`}
                    value={newGoalTitle}
                    onChange={(e) => setNewGoalTitle(e.target.value)}
                    autoFocus
                  />
                  <input
                    className="input-glass"
                    placeholder="Target or note (e.g., 12 books, €2 000)..."
                    value={newGoalSubtitle}
                    onChange={(e) => setNewGoalSubtitle(e.target.value)}
                  />
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button type="submit" className="pill-btn pill-btn-primary" style={{ padding: '7px 14px', fontSize: 12 }}>
                      Save goal
                    </button>
                    <button
                      type="button"
                      className="pill-btn pill-btn-ghost"
                      style={{ padding: '7px 14px', fontSize: 12 }}
                      onClick={() => setAddingToCat(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  onClick={() => setAddingToCat(cat)}
                  style={{
                    padding: '10px',
                    borderRadius: 12,
                    border: '1px dashed var(--border)',
                    fontSize: 12,
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <Plus size={13} /> Add a goal to {cat}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
