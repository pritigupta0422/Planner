import React, { useState } from 'react';
import { BookOpen, Heart, Smile, Sparkles, Trash2 } from 'lucide-react';
import { getTodayKey } from '../data/initialData';

const PROMPTS = [
  'What made me happy today?',
  'What am I proud of?',
  'What do I want to improve tomorrow?',
  'What felt good today?',
  'What do I want to let go of tonight?',
];

const MOODS = ['Happy & glowing', 'Calm & peaceful', 'Focused', 'Grateful', 'Tired', 'Hopeful', 'Overwhelmed'];

export default function JournalTab({
  data,
  onAddJournalEntry,
  onDeleteJournalEntry,
  onLogMood,
}) {
  const [prompt, setPrompt] = useState(PROMPTS[0]);
  const [mood, setMood] = useState(MOODS[0]);
  const [happiness, setHappiness] = useState(4);
  const [text, setText] = useState('');
  const [gratitude, setGratitude] = useState('');

  const moodLogs = data.moodLogs || [];
  const todayKey = getTodayKey();
  const todayMood = moodLogs.find((m) => m.date === todayKey);

  const handleSave = (e) => {
    e.preventDefault();
    if (!text.trim() && !gratitude.trim()) return;
    onAddJournalEntry({
      date: todayKey,
      mood,
      happiness,
      energy: data.energyToday,
      prompt,
      text: text.trim(),
      gratitude: gratitude.trim(),
    });
    if (onLogMood) {
      onLogMood({ date: todayKey, mood, happiness });
    }
    setText('');
    setGratitude('');
  };

  const handleQuickMoodLog = () => {
    if (onLogMood) {
      onLogMood({ date: todayKey, mood, happiness });
    }
  };

  return (
    <div className="fade-in-up">
      <div style={{ marginBottom: 24 }}>
        <span className="micro-label">PROJECT ME · JOURNAL &amp; MOOD</span>
        <h1 className="serif" style={{ fontSize: 38, fontWeight: 500, marginTop: 4 }}>
          A quiet place <span className="serif-italic" style={{ color: 'var(--accent)' }}>for your thoughts</span>.
        </h1>
      </div>

      {/* Happiness & Mood Tracker Bar */}
      <div
        className="glass-card"
        style={{
          padding: '18px 22px',
          marginBottom: 20,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Smile size={15} color="var(--accent)" />
            <span className="micro-label">HAPPINESS &amp; MOOD TRACKER</span>
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>
            {todayMood
              ? `Today logged: ${todayMood.mood} · ${todayMood.happiness}/5 happiness`
              : 'How happy and grounded do you feel today?'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          {/* 1-5 Happiness Hearts */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {[1, 2, 3, 4, 5].map((score) => {
              const active = score <= happiness;
              return (
                <button
                  key={score}
                  type="button"
                  onClick={() => setHappiness(score)}
                  title={`${score} / 5 happiness`}
                  style={{
                    padding: 4,
                    color: active ? 'var(--accent)' : 'var(--text-muted)',
                    transition: 'transform 0.15s ease',
                  }}
                >
                  <Heart size={18} fill={active ? 'var(--accent)' : 'none'} />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="pill-btn pill-btn-ghost"
            style={{ fontSize: 12, padding: '7px 14px' }}
            onClick={handleQuickMoodLog}
          >
            {todayMood ? 'Update today’s mood' : 'Log mood'}
          </button>
        </div>
      </div>

      <div
        className="journal-layout"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)',
          gap: 20,
          alignItems: 'start',
        }}
      >
        {/* Write Entry Card */}
        <form onSubmit={handleSave} className="glass-card" style={{ padding: '24px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span className="micro-label">GENTLE PROMPTS</span>
            <select
              className="input-glass"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              style={{ fontSize: 12, padding: '6px 10px' }}
            >
              {PROMPTS.map((p) => (
                <option key={p} value={p} style={{ color: '#111' }}>{p}</option>
              ))}
            </select>
          </div>

          {/* Quick Prompt Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {PROMPTS.slice(0, 3).map((p) => (
              <button
                type="button"
                key={p}
                onClick={() => setPrompt(p)}
                style={{
                  padding: '5px 11px',
                  borderRadius: 999,
                  fontSize: 11,
                  background: prompt === p ? 'var(--accent-soft)' : 'rgba(0,0,0,0.12)',
                  color: prompt === p ? 'var(--accent)' : 'var(--text-muted)',
                  border: prompt === p ? '1px solid var(--accent)' : '1px solid var(--border)',
                }}
              >
                {p}
              </button>
            ))}
          </div>

          <h2 className="serif-italic" style={{ fontSize: 24, color: 'var(--accent)' }}>
            {prompt}
          </h2>

          {/* Mood Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {MOODS.map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => setMood(m)}
                style={{
                  padding: '5px 12px',
                  borderRadius: 999,
                  fontSize: 11.5,
                  background: mood === m ? 'var(--btn-bg)' : 'rgba(0,0,0,0.14)',
                  color: mood === m ? 'var(--btn-text)' : 'var(--text-secondary)',
                  border: '1px solid var(--border)',
                  fontWeight: mood === m ? 600 : 400,
                }}
              >
                {m}
              </button>
            ))}
          </div>

          <textarea
            className="input-glass"
            rows={6}
            placeholder="Write freely — no pressure, no perfection..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ resize: 'vertical', lineHeight: 1.6 }}
          />

          <input
            className="input-glass"
            placeholder="Grateful for..."
            value={gratitude}
            onChange={(e) => setGratitude(e.target.value)}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="pill-btn pill-btn-primary">
              <Sparkles size={14} /> Save entry
            </button>
          </div>
        </form>

        {/* Past Entries & Mood History */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {moodLogs.length > 0 && (
            <div className="glass-card" style={{ padding: '14px 18px' }}>
              <span className="micro-label">RECENT MOOD LOGS</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                {moodLogs.slice(0, 7).map((m) => (
                  <span
                    key={m.id || m.date}
                    style={{
                      fontSize: 11,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: 'rgba(0,0,0,0.16)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {m.date.slice(5)}: {m.mood} ({m.happiness}/5 ♥)
                  </span>
                ))}
              </div>
            </div>
          )}

          <span className="micro-label">PAST PAGES ({data.journalEntries.length})</span>
          {data.journalEntries.length === 0 ? (
            <div className="glass-card" style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)' }}>
              <BookOpen size={24} style={{ marginBottom: 8, opacity: 0.6 }} />
              <p style={{ fontSize: 13 }}>Your saved reflections will appear here.</p>
            </div>
          ) : (
            data.journalEntries.map((entry) => (
              <div key={entry.id} className="glass-card" style={{ padding: '18px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="micro-label">{entry.date}</span>
                    <span
                      style={{
                        fontSize: 10.5,
                        padding: '2px 9px',
                        borderRadius: 999,
                        background: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      {entry.mood}
                    </span>
                    {entry.happiness && (
                      <span style={{ fontSize: 11, color: 'var(--accent)' }}>
                        {entry.happiness}/5 ♥
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => onDeleteJournalEntry(entry.id)}
                    style={{ color: 'var(--text-muted)' }}
                    title="Delete entry"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>

                {entry.prompt && (
                  <div className="serif-italic" style={{ fontSize: 15, color: 'var(--accent)', marginBottom: 6 }}>
                    {entry.prompt}
                  </div>
                )}
                {entry.text && (
                  <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--text-primary)' }}>
                    {entry.text}
                  </p>
                )}
                {entry.gratitude && (
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 10 }}>
                    ✦ Grateful for: {entry.gratitude}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .journal-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
