import React, { useState } from 'react';
import { Check, Plus, Sparkles, ArrowRight } from 'lucide-react';
import { THEMES } from '../data/themes';
import { ONBOARDING_GOALS, ONBOARDING_HABITS } from '../data/initialData';

const TODO_CATEGORIES = ['Personal', 'Work', 'Shopping', 'Errands', 'Study'];

export default function OnboardingWizard({
  themeId,
  onSelectTheme,
  onComplete,
  onLoadStartPack,
}) {
  const [userName, setUserName] = useState('');
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [customGoal, setCustomGoal] = useState('');
  const [selectedHabits, setSelectedHabits] = useState([]);
  const [customHabit, setCustomHabit] = useState('');
  const [selectedLists, setSelectedLists] = useState(['Personal', 'Work', 'Shopping']);
  const [todayThing, setTodayThing] = useState('');
  const [startPackAdded, setStartPackAdded] = useState(false);

  const toggleItem = (list, setList, item) => {
    setList((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleAddCustomGoal = (e) => {
    e.preventDefault();
    const val = customGoal.trim();
    if (!val) return;
    if (!selectedGoals.includes(val)) {
      setSelectedGoals((prev) => [...prev, val]);
    }
    setCustomGoal('');
  };

  const handleAddCustomHabit = (e) => {
    e.preventDefault();
    const val = customHabit.trim();
    if (!val) return;
    if (!selectedHabits.includes(val)) {
      setSelectedHabits((prev) => [...prev, val]);
    }
    setCustomHabit('');
  };

  const handleFinish = () => {
    if (startPackAdded) {
      onLoadStartPack(userName.trim());
      return;
    }
    onComplete({
      userName: userName.trim(),
      goals: selectedGoals,
      habits: selectedHabits,
      lists: selectedLists,
      todayThing: todayThing.trim(),
    });
  };

  return (
    <div
      className="fade-in-up"
      style={{
        maxWidth: 740,
        margin: '0 auto',
        padding: '44px 20px 64px',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 34 }}>
        <span className="micro-label">PROJECT ME</span>
        <h1
          className="serif"
          style={{
            fontSize: 'clamp(34px, 5vw, 48px)',
            fontWeight: 500,
            marginTop: 8,
            marginBottom: 10,
          }}
        >
          Let&apos;s plan your{' '}
          <span className="serif-italic" style={{ color: 'var(--accent)' }}>
            life project
          </span>
        </h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto' }}>
          Everything here is built from your real life — your tasks, habits, goals, and daily energy. Nothing is pre-faked.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* 0 — YOUR NAME */}
        <section className="glass-card" style={{ padding: '20px 24px' }}>
          <span className="micro-label">YOUR SPACE</span>
          <h2 className="serif" style={{ fontSize: 22, fontWeight: 500, marginTop: 6, marginBottom: 12 }}>
            What should we call you?
          </h2>
          <input
            className="input-glass"
            style={{ width: '100%' }}
            placeholder="Your first name (optional)..."
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </section>

        {/* 1 — CHOOSE YOUR STYLE */}
        <section className="glass-card" style={{ padding: '22px 24px' }}>
          <span className="micro-label">1 — CHOOSE YOUR STYLE</span>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(105px, 1fr))',
              gap: 10,
              marginTop: 14,
            }}
          >
            {THEMES.map((t) => {
              const active = t.id === themeId;
              return (
                <button
                  key={t.id}
                  onClick={() => onSelectTheme(t.id)}
                  style={{
                    padding: '12px 8px',
                    borderRadius: 14,
                    background: active ? 'var(--surface-strong)' : 'rgba(0,0,0,0.12)',
                    border: active ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      background: t.swatchBg,
                      border: '2px solid rgba(255,255,255,0.28)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: active ? '0 0 14px var(--accent-glow)' : 'none',
                    }}
                  >
                    {active && <Check size={14} color={t.swatchDot} />}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      lineHeight: 1.25,
                      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                      fontWeight: active ? 600 : 400,
                      textAlign: 'center',
                    }}
                  >
                    {t.name}
                  </span>
                </button>
              );
            })}
          </div>
          <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 12 }}>
            Tap a style — the page changes right away. You can switch any time later.
          </p>
        </section>

        {/* 2 — LET'S SET YOUR GOALS */}
        <section className="glass-card" style={{ padding: '22px 24px' }}>
          <span className="micro-label">2 — LET&apos;S SET YOUR GOALS</span>
          <h2 className="serif" style={{ fontSize: 22, fontWeight: 500, marginTop: 6, marginBottom: 14 }}>
            What are you actually working toward?
          </h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[
              ...ONBOARDING_GOALS.map((g) => g.title),
              ...selectedGoals.filter((g) => !ONBOARDING_GOALS.some((og) => og.title === g)),
            ].map((goal) => {
              const selected = selectedGoals.includes(goal);
              return (
                <button
                  key={goal}
                  onClick={() => toggleItem(selectedGoals, setSelectedGoals, goal)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 999,
                    fontSize: 12.5,
                    background: selected ? 'var(--btn-bg)' : 'rgba(0,0,0,0.14)',
                    color: selected ? 'var(--btn-text)' : 'var(--text-secondary)',
                    border: selected ? '1px solid transparent' : '1px solid var(--border)',
                    fontWeight: selected ? 600 : 400,
                    transition: 'all 0.18s ease',
                  }}
                >
                  {goal}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleAddCustomGoal}
            style={{ display: 'flex', gap: 8, marginTop: 14 }}
          >
            <input
              className="input-glass"
              style={{ flex: 1 }}
              placeholder="Write your own real goal..."
              value={customGoal}
              onChange={(e) => setCustomGoal(e.target.value)}
            />
            <button type="submit" className="pill-btn pill-btn-ghost" style={{ padding: '8px 16px' }}>
              <Plus size={14} /> Add
            </button>
          </form>

          <button
            onClick={() => setSelectedGoals([])}
            style={{
              marginTop: 12,
              fontSize: 12,
              color: 'var(--text-muted)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            Clear selection <ArrowRight size={12} />
          </button>
        </section>

        {/* 3 — LET'S SET YOUR HABITS */}
        <section className="glass-card" style={{ padding: '22px 24px' }}>
          <span className="micro-label">3 — LET&apos;S SET YOUR HABITS</span>
          <h2 className="serif" style={{ fontSize: 22, fontWeight: 500, marginTop: 6, marginBottom: 14 }}>
            Daily habits you want to track.
          </h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[
              ...ONBOARDING_HABITS.map((h) => h.title),
              ...selectedHabits.filter((h) => !ONBOARDING_HABITS.some((oh) => oh.title === h)),
            ].map((habit) => {
              const selected = selectedHabits.includes(habit);
              return (
                <button
                  key={habit}
                  onClick={() => toggleItem(selectedHabits, setSelectedHabits, habit)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 999,
                    fontSize: 12.5,
                    background: selected ? 'var(--btn-bg)' : 'rgba(0,0,0,0.14)',
                    color: selected ? 'var(--btn-text)' : 'var(--text-secondary)',
                    border: selected ? '1px solid transparent' : '1px solid var(--border)',
                    fontWeight: selected ? 600 : 400,
                    transition: 'all 0.18s ease',
                  }}
                >
                  {habit}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleAddCustomHabit}
            style={{ display: 'flex', gap: 8, marginTop: 14 }}
          >
            <input
              className="input-glass"
              style={{ flex: 1 }}
              placeholder="Add your own daily habit..."
              value={customHabit}
              onChange={(e) => setCustomHabit(e.target.value)}
            />
            <button type="submit" className="pill-btn pill-btn-ghost" style={{ padding: '8px 16px' }}>
              <Plus size={14} /> Add
            </button>
          </form>

          <button
            onClick={() => setSelectedHabits([])}
            style={{
              marginTop: 12,
              fontSize: 12,
              color: 'var(--text-muted)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            Clear selection <ArrowRight size={12} />
          </button>
        </section>

        {/* 4 — YOUR TO-DO LISTS */}
        <section className="glass-card" style={{ padding: '22px 24px' }}>
          <span className="micro-label">4 — YOUR TO-DO LISTS</span>
          <h2 className="serif" style={{ fontSize: 22, fontWeight: 500, marginTop: 6, marginBottom: 14 }}>
            Pick the lists you use in daily life.
          </h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            {TODO_CATEGORIES.map((cat) => {
              const selected = selectedLists.includes(cat);
              return (
                <button
                  key={cat}
                  onClick={() => toggleItem(selectedLists, setSelectedLists, cat)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 999,
                    fontSize: 12.5,
                    background: selected ? 'var(--btn-bg)' : 'rgba(0,0,0,0.14)',
                    color: selected ? 'var(--btn-text)' : 'var(--text-secondary)',
                    border: selected ? '1px solid transparent' : '1px solid var(--border)',
                    fontWeight: selected ? 600 : 400,
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <input
            className="input-glass"
            style={{ width: '100%' }}
            placeholder="First real task for today (optional)..."
            value={todayThing}
            onChange={(e) => setTodayThing(e.target.value)}
          />
        </section>

        {/* OPTIONAL STARTER TEMPLATE */}
        <section className="glass-card" style={{ padding: '20px 24px' }}>
          <span className="micro-label">OPTIONAL STARTER TEMPLATE</span>
          <h3 className="serif" style={{ fontSize: 20, fontWeight: 500, marginTop: 6 }}>
            Want a clean everyday template to edit?
          </h3>
          <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 6, lineHeight: 1.55 }}>
            Adds realistic everyday items (water, walk, groceries, focus block, savings goal) all starting at 0% so only your real actions count.
          </p>
          <button
            className="pill-btn pill-btn-ghost"
            onClick={() => setStartPackAdded((prev) => !prev)}
            style={{
              marginTop: 14,
              background: startPackAdded ? 'var(--accent-soft)' : undefined,
              borderColor: startPackAdded ? 'var(--accent)' : undefined,
            }}
          >
            {startPackAdded ? <Check size={14} /> : <Sparkles size={14} />}
            {startPackAdded ? 'Everyday template selected' : 'Use everyday starter template'}
          </button>
        </section>
      </div>

      {/* Footer CTA */}
      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
          All numbers start from your real actions and save automatically in your browser.
        </p>
        <button
          className="pill-btn pill-btn-primary"
          onClick={handleFinish}
          style={{ padding: '13px 34px', fontSize: '14px' }}
        >
          Open my Project Me
        </button>
      </div>
    </div>
  );
}
