import React, { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const HABIT_CATS = ['Health', 'Mind', 'Vitamins', 'Creative'];

export default function HabitsTab({ data, onToggleHabit, onToggleHabitDay, onAddHabit, onDeleteHabit }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Health');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddHabit({ title: title.trim(), category });
    setTitle('');
  };

  const doneCount = data.habits.filter((h) => h.doneToday).length;

  return (
    <div className="fade-in-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14, marginBottom: 24 }}>
        <div>
          <span className="micro-label">PROJECT ME · HABITS</span>
          <h1 className="serif" style={{ fontSize: 38, fontWeight: 500, marginTop: 4 }}>
            Small things you <span className="serif-italic" style={{ color: 'var(--accent)' }}>repeat gently</span>.
          </h1>
        </div>
        <span className="micro-label">{doneCount} OF {data.habits.length} DONE TODAY</span>
      </div>

      {/* Add Habit Bar */}
      <form
        onSubmit={handleAdd}
        className="glass-card"
        style={{
          padding: '14px 18px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          marginBottom: 20,
          alignItems: 'center',
        }}
      >
        <input
          className="input-glass"
          style={{ flex: '1 1 220px' }}
          placeholder="Add a new daily habit..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select
          className="input-glass"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {HABIT_CATS.map((c) => (
            <option key={c} value={c} style={{ color: '#111' }}>{c}</option>
          ))}
        </select>
        <button type="submit" className="pill-btn pill-btn-primary">
          <Plus size={14} /> Add habit
        </button>
      </form>

      {/* Weekly Habit Tracker */}
      <div className="glass-card" style={{ padding: '20px 22px', overflowX: 'auto' }}>
        {data.habits.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            No habits yet. Add your first small ritual above.
          </p>
        ) : (
          <div style={{ minWidth: 520, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* Header Row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 90px repeat(7, 34px) 34px',
                alignItems: 'center',
                gap: 8,
                paddingBottom: 8,
                borderBottom: '1px solid var(--border)',
              }}
            >
              <span className="micro-label">HABIT</span>
              <span className="micro-label">CATEGORY</span>
              {DAYS.map((d, i) => (
                <span key={i} className="micro-label" style={{ textAlign: 'center' }}>{d}</span>
              ))}
              <span />
            </div>

            {data.habits.map((h) => {
              const week = h.week || [false, false, false, false, false, false, h.doneToday];
              return (
                <div
                  key={h.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 90px repeat(7, 34px) 34px',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 4px',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.03)',
                  }}
                >
                  <button
                    onClick={() => onToggleHabit(h.id)}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left' }}
                  >
                    <span className={`check-circle ${h.doneToday ? 'checked' : ''}`}>
                      {h.doneToday && <Check size={11} strokeWidth={3} />}
                    </span>
                    <span style={{ fontSize: 13.5, fontWeight: 500 }}>{h.title}</span>
                  </button>

                  <span
                    style={{
                      fontSize: 11,
                      padding: '3px 9px',
                      borderRadius: 999,
                      background: 'var(--accent-soft)',
                      color: 'var(--accent)',
                      textAlign: 'center',
                      width: 'fit-content',
                    }}
                  >
                    {h.category || 'Daily'}
                  </span>

                  {week.map((checked, dayIdx) => (
                    <button
                      key={dayIdx}
                      onClick={() => onToggleHabitDay(h.id, dayIdx)}
                      style={{
                        width: 26,
                        height: 26,
                        margin: '0 auto',
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: checked ? 'var(--accent)' : 'rgba(255,255,255,0.07)',
                        color: checked ? 'var(--btn-text)' : 'transparent',
                        border: '1px solid var(--border)',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <Check size={12} strokeWidth={3} />
                    </button>
                  ))}

                  <button
                    onClick={() => onDeleteHabit(h.id)}
                    title="Delete habit"
                    style={{ color: 'var(--text-muted)', display: 'flex', justifyContent: 'center' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
