import React, { useState } from 'react';
import { Check, Droplets, Pencil, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { AFFIRMATIONS } from '../data/initialData';

const PERIODS = [
  { id: 'morning', label: 'MORNING' },
  { id: 'afternoon', label: 'AFTERNOON' },
  { id: 'evening', label: 'EVENING' },
];

export default function TodayTab({
  data,
  onToggleTask,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onToggleHabit,
  onSetEnergy,
  onSetWater,
  onCycleAffirmation,
}) {
  const [newTitle, setNewTitle] = useState('');
  const [newPeriod, setNewPeriod] = useState('morning');
  const [newList, setNewList] = useState(Object.keys(data.todoLists)[0] || 'Personal');
  const [newTime, setNewTime] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [showWrapped, setShowWrapped] = useState(false);

  const now = new Date();
  const dayNum = now.getDate();
  const monthName = now.toLocaleString('en-US', { month: 'long' }).toUpperCase();
  const weekdayName = now.toLocaleString('en-US', { weekday: 'long' }).toUpperCase();
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const affirmation = AFFIRMATIONS[data.affirmationIndex % AFFIRMATIONS.length];
  const habitsDone = data.habits.filter((h) => h.doneToday).length;
  const tasksDone = data.todayTasks.filter((t) => t.done).length;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask({
      title: newTitle.trim(),
      period: newPeriod,
      list: newList,
      time: newTime.trim() || (newPeriod === 'morning' ? '10:00 AM' : newPeriod === 'afternoon' ? '02:00 PM' : '08:00 PM'),
    });
    setNewTitle('');
    setNewTime('');
  };

  const startEdit = (task) => {
    setEditingTaskId(task.id);
    setEditingTitle(task.title);
  };

  const saveEdit = (taskId) => {
    if (editingTitle.trim() && onEditTask) {
      onEditTask(taskId, editingTitle.trim());
    }
    setEditingTaskId(null);
  };

  return (
    <div className="fade-in-up">
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div>
          <span className="micro-label">PROJECT ME</span>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
            {data.userName ? `${greeting}, ${data.userName}` : greeting}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '0.02em' }}>{timeStr}</div>
          <div className="micro-label">{now.getFullYear()}</div>
        </div>
      </div>

      {/* 3-Column Today Grid */}
      <div
        className="today-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '290px minmax(0, 1fr) 280px',
          gap: 18,
          alignItems: 'start',
        }}
      >
        {/* LEFT COLUMN: Date, Affirmation, Life Wrapped, Energy */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ padding: '4px 4px 8px' }}>
            <div className="serif" style={{ fontSize: 64, fontWeight: 500, lineHeight: 0.95 }}>
              {dayNum}
            </div>
            <div className="micro-label" style={{ marginTop: 8 }}>
              {monthName} · {weekdayName}
            </div>
            <h2 className="serif" style={{ fontSize: 28, fontWeight: 500, lineHeight: 1.15, marginTop: 14 }}>
              Become who <span className="serif-italic" style={{ color: 'var(--accent)' }}>you choose to be</span>.
            </h2>
          </div>

          {/* Random Daily Affirmation Generator */}
          <button
            className="glass-card"
            onClick={onCycleAffirmation}
            style={{
              padding: '16px 18px',
              textAlign: 'left',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
            title="Click to generate a random daily affirmation"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="micro-label">DAILY AFFIRMATION</span>
              <Sparkles size={13} color="var(--accent)" />
            </div>
            <p className="serif-italic" style={{ fontSize: 17, lineHeight: 1.4, color: 'var(--text-primary)' }}>
              &ldquo;{affirmation}&rdquo;
            </p>
            <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>✦ Tap for a random affirmation</span>
          </button>

          {/* Life Wrapped Pill */}
          <button
            className="glass-card"
            onClick={() => setShowWrapped(true)}
            style={{
              padding: '13px 18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 13,
              fontWeight: 500,
            }}
          >
            <span>Life Wrapped · {now.toLocaleString('en-US', { month: 'long' })} {now.getFullYear()}</span>
            <span style={{ color: 'var(--accent)' }}>Open →</span>
          </button>

          {/* Energy Slider Card */}
          <div className="glass-card" style={{ padding: '18px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="micro-label">ENERGY</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>
                {data.energyToday}%
              </span>
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 6, marginBottom: 14 }}>
              How much is in you today?
            </p>

            {/* 10-step clickable energy bar */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 5 }}>
              {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((step) => {
                const active = step <= data.energyToday;
                return (
                  <button
                    key={step}
                    onClick={() => onSetEnergy(step)}
                    title={`${step}%`}
                    style={{
                      height: 22,
                      borderRadius: 6,
                      background: active ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                      opacity: active ? 0.45 + (step / 100) * 0.55 : 1,
                      transition: 'all 0.18s ease',
                    }}
                  />
                );
              })}
            </div>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 10 }}>
              Tap to set it. Your Vision chart updates live.
            </p>
          </div>
        </div>

        {/* CENTER COLUMN: Today's Schedule */}
        <div className="glass-card" style={{ padding: '22px 22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div>
              <h2 className="serif" style={{ fontSize: 28, fontWeight: 500 }}>Today</h2>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {tasksDone} of {data.todayTasks.length} completed
              </span>
            </div>
          </div>

          {/* Quick Add Task Form */}
          <form
            onSubmit={handleAdd}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: 20,
              padding: 12,
              borderRadius: 14,
              background: 'rgba(0,0,0,0.14)',
              border: '1px solid var(--border)',
            }}
          >
            <input
              className="input-glass"
              style={{ flex: '1 1 180px', background: 'transparent', border: 'none', padding: '6px 8px' }}
              placeholder="Add something real you need to do today..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <select
              className="input-glass"
              value={newPeriod}
              onChange={(e) => setNewPeriod(e.target.value)}
              style={{ padding: '6px 10px', fontSize: 12 }}
            >
              <option value="morning" style={{ color: '#111' }}>Morning</option>
              <option value="afternoon" style={{ color: '#111' }}>Afternoon</option>
              <option value="evening" style={{ color: '#111' }}>Evening</option>
            </select>
            <select
              className="input-glass"
              value={newList}
              onChange={(e) => setNewList(e.target.value)}
              style={{ padding: '6px 10px', fontSize: 12 }}
            >
              {Object.keys(data.todoLists).map((l) => (
                <option key={l} value={l} style={{ color: '#111' }}>{l}</option>
              ))}
            </select>
            <input
              className="input-glass"
              style={{ width: 88, padding: '6px 10px', fontSize: 12 }}
              placeholder="Time"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
            />
            <button type="submit" className="pill-btn pill-btn-primary" style={{ padding: '6px 14px', fontSize: 12 }}>
              <Plus size={14} /> Add
            </button>
          </form>

          {/* Grouped Periods */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {PERIODS.map((p) => {
              const items = data.todayTasks.filter((t) => t.period === p.id);
              return (
                <div key={p.id}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <span className="micro-label">{p.label}</span>
                    {p.id === 'morning' && items.length > 0 && (
                      <span
                        style={{
                          fontSize: 9,
                          padding: '2px 7px',
                          borderRadius: 999,
                          background: 'var(--accent-soft)',
                          color: 'var(--accent)',
                          fontWeight: 600,
                        }}
                      >
                        FOCUS
                      </span>
                    )}
                  </div>

                  {items.length === 0 ? (
                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--text-muted)',
                        padding: '10px 14px',
                        borderRadius: 12,
                        border: '1px dashed var(--border)',
                      }}
                    >
                      Nothing scheduled yet — add a task above or leave space for rest.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {items.map((task) => (
                        <div
                          key={task.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '12px 14px',
                            borderRadius: 14,
                            background: task.done ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.075)',
                            border: '1px solid var(--border)',
                            gap: 10,
                          }}
                        >
                          {editingTaskId === task.id ? (
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                saveEdit(task.id);
                              }}
                              style={{ display: 'flex', gap: 8, flex: 1 }}
                            >
                              <input
                                className="input-glass"
                                style={{ flex: 1, padding: '6px 10px' }}
                                value={editingTitle}
                                onChange={(e) => setEditingTitle(e.target.value)}
                                autoFocus
                              />
                              <button type="submit" className="pill-btn pill-btn-primary" style={{ padding: '6px 12px', fontSize: 11.5 }}>
                                Save
                              </button>
                            </form>
                          ) : (
                            <button
                              onClick={() => onToggleTask(task.id)}
                              style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, textAlign: 'left' }}
                            >
                              <span className={`check-circle ${task.done ? 'checked' : ''}`}>
                                {task.done && <Check size={11} strokeWidth={3} />}
                              </span>
                              <div>
                                <div
                                  style={{
                                    fontSize: 13.5,
                                    fontWeight: 500,
                                    color: task.done ? 'var(--text-muted)' : 'var(--text-primary)',
                                    textDecoration: task.done ? 'line-through' : 'none',
                                  }}
                                >
                                  {task.title}
                                </div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                                  {task.time} · {task.list}
                                </div>
                              </div>
                            </button>
                          )}

                          <div style={{ display: 'flex', gap: 4 }}>
                            <button
                              onClick={() => startEdit(task)}
                              title="Edit task"
                              style={{ color: 'var(--text-muted)', padding: 4 }}
                            >
                              <Pencil size={13} />
                            </button>
                            <button
                              onClick={() => onDeleteTask(task.id)}
                              title="Remove task"
                              style={{ color: 'var(--text-muted)', padding: 4 }}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Today's Habits & Water */}
        <div className="glass-card" style={{ padding: '20px 18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span className="micro-label">TODAY&apos;S HABITS</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>
              {habitsDone}/{data.habits.length}
            </span>
          </div>

          {/* Water Tracker */}
          <div
            style={{
              padding: '12px 14px',
              borderRadius: 14,
              background: 'rgba(0,0,0,0.14)',
              border: '1px solid var(--border)',
              marginBottom: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 8 }}>
              <span style={{ fontWeight: 500 }}>Water</span>
              <span style={{ color: 'var(--text-secondary)' }}>{data.waterGlasses} / 8 glasses</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 4 }}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
                const filled = n <= data.waterGlasses;
                return (
                  <button
                    key={n}
                    onClick={() => onSetWater(filled && n === data.waterGlasses ? n - 1 : n)}
                    style={{
                      height: 24,
                      borderRadius: 7,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: filled ? 'var(--accent-soft)' : 'rgba(255,255,255,0.06)',
                      border: filled ? '1px solid var(--accent)' : '1px solid var(--border)',
                      color: filled ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                  >
                    <Droplets size={12} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Habit Checklist */}
          {data.habits.length === 0 ? (
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              No daily habits yet — add them in the Habits tab.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {data.habits.map((h) => (
                <button
                  key={h.id}
                  onClick={() => onToggleHabit(h.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: h.doneToday ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.08)',
                    border: '1px solid var(--border)',
                    textAlign: 'left',
                  }}
                >
                  <span className={`check-circle ${h.doneToday ? 'checked' : ''}`}>
                    {h.doneToday && <Check size={11} strokeWidth={3} />}
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      color: h.doneToday ? 'var(--text-muted)' : 'var(--text-primary)',
                      textDecoration: h.doneToday ? 'line-through' : 'none',
                    }}
                  >
                    {h.title}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Life Wrapped Modal */}
      {showWrapped && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(12, 8, 12, 0.68)',
            backdropFilter: 'blur(10px)',
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setShowWrapped(false)}
        >
          <div
            className="glass-card fade-in-up"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 420, width: '100%', padding: 28, position: 'relative' }}
          >
            <button
              onClick={() => setShowWrapped(false)}
              style={{ position: 'absolute', top: 18, right: 18, color: 'var(--text-muted)' }}
            >
              <X size={18} />
            </button>
            <span className="micro-label">LIFE WRAPPED</span>
            <h3 className="serif" style={{ fontSize: 30, marginTop: 6, marginBottom: 14 }}>
              Your Real Snapshot
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13.5, color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 12, background: 'rgba(0,0,0,0.16)' }}>
                <span>Today&apos;s tasks completed</span>
                <strong style={{ color: 'var(--accent)' }}>{tasksDone} / {data.todayTasks.length}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 12, background: 'rgba(0,0,0,0.16)' }}>
                <span>Habits checked today</span>
                <strong style={{ color: 'var(--accent)' }}>{habitsDone} / {data.habits.length}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 12, background: 'rgba(0,0,0,0.16)' }}>
                <span>Water logged today</span>
                <strong style={{ color: 'var(--accent)' }}>{data.waterGlasses} / 8 glasses</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 12, background: 'rgba(0,0,0,0.16)' }}>
                <span>Energy level</span>
                <strong style={{ color: 'var(--accent)' }}>{data.energyToday}%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 12, background: 'rgba(0,0,0,0.16)' }}>
                <span>Active year goals</span>
                <strong style={{ color: 'var(--accent)' }}>{data.goals.length}</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1080px) {
          .today-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
