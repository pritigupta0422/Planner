import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  Eye,
  Heart,
  ListTodo,
  Palette,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Sun,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import { THEMES, applyTheme } from './data/themes';
import {
  AFFIRMATIONS,
  DEFAULT_BINGO_TILES,
  ONBOARDING_GOALS,
  ONBOARDING_HABITS,
  createEmptyData,
  createStarterTemplate,
  getTodayKey,
} from './data/initialData';
import CosmicIntro from './components/CosmicIntro';
import OnboardingWizard from './components/OnboardingWizard';
import VisionTab from './components/VisionTab';
import TodayTab from './components/TodayTab';
import GoalsTab from './components/GoalsTab';
import HabitsTab from './components/HabitsTab';
import TodoTab from './components/TodoTab';
import JournalTab from './components/JournalTab';
import FutureSelfTab from './components/FutureSelfTab';
import MyWorldTab from './components/MyWorldTab';
import MonthlyResetTab from './components/MonthlyResetTab';
import LoadingScreen from './components/LoadingScreen';
import InstallAppPopup from './components/InstallAppPopup';

const STORAGE_KEY = 'project_me_planner_v2';

const NAV_ITEMS = [
  { id: 'vision', label: 'Vision', icon: Eye },
  { id: 'today', label: 'Today', icon: Sun },
  { id: 'habits', label: 'Habits', icon: CheckCircle2 },
  { id: 'goals', label: 'Goals', icon: Target },
  { id: 'todo', label: 'To-do', icon: ListTodo },
  { id: 'journal', label: 'Journal', icon: BookOpen },
  { id: 'world', label: 'My World', icon: Sparkles },
  { id: 'reset', label: 'Reset', icon: RefreshCw },
  { id: 'future', label: 'Future', icon: Heart },
];

function syncTodayHistory(stateData) {
  const todayKey = getTodayKey();
  const tasksDone = stateData.todayTasks.filter((t) => t.done).length;
  const tasksTotal = stateData.todayTasks.length;
  const habitsDone = stateData.habits.filter((h) => h.doneToday).length;
  const habitsTotal = stateData.habits.length;

  return {
    ...stateData,
    lastActiveDate: todayKey,
    historyByDate: {
      ...(stateData.historyByDate || {}),
      [todayKey]: {
        energy: stateData.energyToday,
        water: stateData.waterGlasses,
        tasksDone,
        tasksTotal,
        habitsDone,
        habitsTotal,
      },
    },
  };
}

export default function App() {
  const [savedState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      // Handle new calendar day rollover while keeping real history
      const todayKey = getTodayKey();
      if (parsed?.data?.lastActiveDate && parsed.data.lastActiveDate !== todayKey) {
        parsed.data.habits = (parsed.data.habits || []).map((h) => ({
          ...h,
          doneToday: false,
        }));
        parsed.data.waterGlasses = 0;
        parsed.data.lastActiveDate = todayKey;
      }
      if (parsed?.data && (!parsed.data.bingoTiles || parsed.data.bingoTiles.length === 0)) {
        parsed.data.bingoTiles = DEFAULT_BINGO_TILES.map((label, i) => ({
          id: `bingo_${i}`,
          label,
          done: false,
        }));
      }
      return parsed;
    } catch {
      return null;
    }
  });

  const [screen, setScreen] = useState(savedState?.screen || 'intro'); // 'intro' | 'onboarding' | 'app'
  const [activeTab, setActiveTab] = useState(savedState?.activeTab || 'today');
  const [themeId, setThemeId] = useState(savedState?.themeId || 'plum-champagne');
  const [data, setData] = useState(() => savedState?.data || createEmptyData());
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [showFutureWhisper, setShowFutureWhisper] = useState(true);
  const [bootPhase, setBootPhase] = useState('loading'); // 'loading' | 'fading' | 'done'
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallPopup, setShowInstallPopup] = useState(() => {
    if (typeof window === 'undefined') return false;
    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      window.navigator?.standalone === true;
    return !isStandalone;
  });

  useEffect(() => {
    const t1 = setTimeout(() => setBootPhase('fading'), 450);
    const t2 = setTimeout(() => setBootPhase('done'), 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onInstalled = () => {
      setDeferredPrompt(null);
      setShowInstallPopup(false);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const updateData = (updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      return syncTodayHistory(next);
    });
  };

  useEffect(() => {
    applyTheme(themeId);
  }, [themeId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [screen, activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ screen, activeTab, themeId, data })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [screen, activeTab, themeId, data]);

  const handleOnboardingComplete = ({ userName, goals, habits, lists, todayThing }) => {
    const newGoals = goals.map((title, i) => {
      const preset = ONBOARDING_GOALS.find((g) => g.title === title);
      return {
        id: `g_onb_${i}_${Date.now()}`,
        category: preset?.category || 'Life',
        title,
        subtitle: preset?.target || '0% complete',
        progress: 0,
        steps: [],
      };
    });

    const newHabits = habits.map((title, i) => {
      const preset = ONBOARDING_HABITS.find((h) => h.title === title);
      return {
        id: `h_onb_${i}_${Date.now()}`,
        title,
        category: preset?.category || 'Health',
        doneToday: false,
        week: [false, false, false, false, false, false, false],
      };
    });

    const newLists = {};
    (lists.length ? lists : ['Personal']).forEach((l) => {
      newLists[l] = [];
    });

    const todayTasks = todayThing
      ? [
          {
            id: `t_onb_${Date.now()}`,
            title: todayThing,
            time: '10:00 AM',
            period: 'morning',
            list: Object.keys(newLists)[0] || 'Personal',
            done: false,
          },
        ]
      : [];

    const base = createEmptyData(userName);
    updateData({
      ...base,
      goals: newGoals,
      habits: newHabits,
      todoLists: newLists,
      todayTasks,
    });
    setActiveTab('today');
    setScreen('app');
  };

  const handleLoadStartPack = (userName = '') => {
    updateData(createStarterTemplate(userName));
    setActiveTab('today');
    setScreen('app');
  };

  // Today Task Handlers
  const toggleTask = (taskId) => {
    updateData((prev) => ({
      ...prev,
      todayTasks: prev.todayTasks.map((t) =>
        t.id === taskId ? { ...t, done: !t.done } : t
      ),
    }));
  };

  const addTask = ({ title, period, list, time }) => {
    updateData((prev) => ({
      ...prev,
      todayTasks: [
        ...prev.todayTasks,
        { id: `t_${Date.now()}`, title, period, list, time, done: false },
      ],
    }));
  };

  const editTask = (taskId, title) => {
    updateData((prev) => ({
      ...prev,
      todayTasks: prev.todayTasks.map((t) =>
        t.id === taskId ? { ...t, title } : t
      ),
    }));
  };

  const deleteTask = (taskId) => {
    updateData((prev) => ({
      ...prev,
      todayTasks: prev.todayTasks.filter((t) => t.id !== taskId),
    }));
  };

  // Habit Handlers
  const toggleHabit = (habitId) => {
    updateData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const nextDone = !h.doneToday;
        const week = h.week ? [...h.week] : [false, false, false, false, false, false, false];
        week[6] = nextDone;
        return { ...h, doneToday: nextDone, week };
      }),
    }));
  };

  const toggleHabitDay = (habitId, dayIdx) => {
    updateData((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const week = h.week ? [...h.week] : [false, false, false, false, false, false, false];
        week[dayIdx] = !week[dayIdx];
        return {
          ...h,
          week,
          doneToday: dayIdx === 6 ? week[6] : h.doneToday,
        };
      }),
    }));
  };

  const addHabit = ({ title, category }) => {
    updateData((prev) => ({
      ...prev,
      habits: [
        ...prev.habits,
        {
          id: `h_${Date.now()}`,
          title,
          category,
          doneToday: false,
          week: [false, false, false, false, false, false, false],
        },
      ],
    }));
  };

  const deleteHabit = (habitId) => {
    updateData((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== habitId),
    }));
  };

  // Goal Handlers
  const addGoal = ({ category, title, subtitle }) => {
    updateData((prev) => ({
      ...prev,
      goals: [
        ...prev.goals,
        { id: `g_${Date.now()}`, category, title, subtitle, progress: 0, steps: [] },
      ],
    }));
  };

  const updateGoalProgress = (goalId, progress) => {
    updateData((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId ? { ...g, progress, subtitle: `${progress}% complete` } : g
      ),
    }));
  };

  const toggleGoalStep = (goalId, stepId) => {
    updateData((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => {
        if (g.id !== goalId) return g;
        const steps = (g.steps || []).map((s) =>
          s.id === stepId ? { ...s, done: !s.done } : s
        );
        const doneCount = steps.filter((s) => s.done).length;
        const progress = steps.length ? Math.round((doneCount / steps.length) * 100) : g.progress;
        return {
          ...g,
          steps,
          progress,
          subtitle: steps.length ? `${doneCount} of ${steps.length} steps complete` : g.subtitle,
        };
      }),
    }));
  };

  const addGoalStep = (goalId, title) => {
    updateData((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => {
        if (g.id !== goalId) return g;
        const steps = [...(g.steps || []), { id: `gs_${Date.now()}`, title, done: false }];
        const doneCount = steps.filter((s) => s.done).length;
        const progress = Math.round((doneCount / steps.length) * 100);
        return { ...g, steps, progress, subtitle: `${doneCount} of ${steps.length} steps complete` };
      }),
    }));
  };

  const deleteGoal = (goalId) => {
    updateData((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId),
    }));
  };

  // To-do List Handlers
  const addTodoItem = (listName, title) => {
    updateData((prev) => ({
      ...prev,
      todoLists: {
        ...prev.todoLists,
        [listName]: [
          ...(prev.todoLists[listName] || []),
          { id: `td_${Date.now()}`, title, done: false },
        ],
      },
    }));
  };

  const toggleTodoItem = (listName, itemId) => {
    updateData((prev) => ({
      ...prev,
      todoLists: {
        ...prev.todoLists,
        [listName]: (prev.todoLists[listName] || []).map((item) =>
          item.id === itemId ? { ...item, done: !item.done } : item
        ),
      },
    }));
  };

  const deleteTodoItem = (listName, itemId) => {
    updateData((prev) => ({
      ...prev,
      todoLists: {
        ...prev.todoLists,
        [listName]: (prev.todoLists[listName] || []).filter((i) => i.id !== itemId),
      },
    }));
  };

  const addTodoList = (name) => {
    updateData((prev) => {
      if (prev.todoLists[name]) return prev;
      return {
        ...prev,
        todoLists: { ...prev.todoLists, [name]: [] },
      };
    });
  };

  const moveToToday = (listName, item) => {
    addTask({ title: item.title, period: 'afternoon', list: listName, time: 'Today' });
    deleteTodoItem(listName, item.id);
    setActiveTab('today');
  };

  // Journal Handlers
  const addJournalEntry = (entry) => {
    updateData((prev) => ({
      ...prev,
      journalEntries: [{ id: `j_${Date.now()}`, ...entry }, ...prev.journalEntries],
    }));
  };

  const deleteJournalEntry = (entryId) => {
    updateData((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((j) => j.id !== entryId),
    }));
  };

  // Future Self Letters
  const addFutureLetter = (text) => {
    updateData((prev) => ({
      ...prev,
      futureLetters: [
        { id: `fl_${Date.now()}`, date: getTodayKey(), text },
        ...(prev.futureLetters || []),
      ],
    }));
  };

  const deleteFutureLetter = (letterId) => {
    updateData((prev) => ({
      ...prev,
      futureLetters: (prev.futureLetters || []).filter((l) => l.id !== letterId),
    }));
  };

  // Mood Log Handler
  const logMood = ({ date, mood, happiness }) => {
    updateData((prev) => {
      const existing = prev.moodLogs || [];
      const filtered = existing.filter((m) => m.date !== date);
      return {
        ...prev,
        moodLogs: [{ id: `md_${Date.now()}`, date, mood, happiness }, ...filtered],
      };
    });
  };

  // Export & Reset Handlers
  const handleExportData = () => {
    const blob = new Blob([JSON.stringify({ themeId, data }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `project-me-${getTodayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setData(createEmptyData());
    setShowThemeModal(false);
    setScreen('onboarding');
  };

  if (screen === 'intro') {
    return (
      <>
        {bootPhase !== 'done' && <LoadingScreen fading={bootPhase === 'fading'} />}
        {bootPhase === 'done' && showInstallPopup && (
          <InstallAppPopup
            deferredPrompt={deferredPrompt}
            onInstalled={() => setShowInstallPopup(false)}
            onClose={() => setShowInstallPopup(false)}
          />
        )}
        <CosmicIntro
          onBegin={() => setScreen('onboarding')}
          onSkipToApp={() => setScreen('app')}
        />
      </>
    );
  }

  if (screen === 'onboarding') {
    return (
      <>
        {bootPhase !== 'done' && <LoadingScreen fading={bootPhase === 'fading'} />}
        {bootPhase === 'done' && showInstallPopup && (
          <InstallAppPopup
            deferredPrompt={deferredPrompt}
            onInstalled={() => setShowInstallPopup(false)}
            onClose={() => setShowInstallPopup(false)}
          />
        )}
        <OnboardingWizard
          themeId={themeId}
          onSelectTheme={setThemeId}
          onComplete={handleOnboardingComplete}
          onLoadStartPack={handleLoadStartPack}
        />
      </>
    );
  }

  return (
    <div className="app-shell">
      {bootPhase !== 'done' && <LoadingScreen fading={bootPhase === 'fading'} />}
      {bootPhase === 'done' && showInstallPopup && (
        <InstallAppPopup
          deferredPrompt={deferredPrompt}
          onInstalled={() => setShowInstallPopup(false)}
          onClose={() => setShowInstallPopup(false)}
        />
      )}
      {/* Left Sidebar Rail (Desktop) / Top Header + Floating Dock (Mobile) */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <img
            src="/logo.svg"
            alt="Project Me"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
              flexShrink: 0,
            }}
          />
          <span className="sidebar-brand-title">Project Me</span>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${active ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon size={17} strokeWidth={active ? 2.2 : 1.7} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-actions">
          <button
            className="nav-item"
            onClick={() => setShowThemeModal(true)}
            title="Style & data settings"
          >
            <Palette size={16} />
            <span>Style</span>
          </button>
          <button
            className="nav-item"
            onClick={() => setScreen('intro')}
            title="Replay cosmic intro"
          >
            <RotateCcw size={15} />
            <span>Intro</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="main-content">
        {/* My Future Self — gentle note shown every time you open the app */}
        {showFutureWhisper && (
          <div
            className="glass-card fade-in-up"
            style={{
              marginBottom: 20,
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              background:
                'linear-gradient(90deg, var(--accent-soft), rgba(255,255,255,0.06))',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--border-strong)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent)',
                  flexShrink: 0,
                }}
              >
                <Heart size={14} fill="var(--accent)" />
              </span>
              <div>
                <span className="micro-label" style={{ display: 'block', marginBottom: 2 }}>
                  MY FUTURE SELF
                </span>
                <p className="serif-italic" style={{ fontSize: 18, color: 'var(--text-primary)' }}>
                  &ldquo;She&apos;s becoming everything she once dreamed of. Keep going, sweetheart.&rdquo;
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {activeTab !== 'future' && (
                <button
                  className="pill-btn pill-btn-ghost"
                  style={{ fontSize: 11.5, padding: '6px 14px' }}
                  onClick={() => {
                    setActiveTab('future');
                    setShowFutureWhisper(false);
                  }}
                >
                  See my growth →
                </button>
              )}
              <button
                onClick={() => setShowFutureWhisper(false)}
                title="Dismiss"
                style={{ color: 'var(--text-muted)', padding: 4 }}
              >
                <X size={16} />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'vision' && (
          <VisionTab
            data={data}
            onToggleHabit={toggleHabit}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'today' && (
          <TodayTab
            data={data}
            onToggleTask={toggleTask}
            onAddTask={addTask}
            onEditTask={editTask}
            onDeleteTask={deleteTask}
            onToggleHabit={toggleHabit}
            onSetEnergy={(energyToday) => updateData((p) => ({ ...p, energyToday }))}
            onSetWater={(waterGlasses) => updateData((p) => ({ ...p, waterGlasses }))}
            onCycleAffirmation={() =>
              updateData((p) => {
                if (AFFIRMATIONS.length <= 1) return p;
                let nextIdx = Math.floor(Math.random() * AFFIRMATIONS.length);
                if (nextIdx === p.affirmationIndex) {
                  nextIdx = (nextIdx + 1) % AFFIRMATIONS.length;
                }
                return { ...p, affirmationIndex: nextIdx };
              })
            }
          />
        )}
        {activeTab === 'habits' && (
          <HabitsTab
            data={data}
            onToggleHabit={toggleHabit}
            onToggleHabitDay={toggleHabitDay}
            onAddHabit={addHabit}
            onDeleteHabit={deleteHabit}
          />
        )}
        {activeTab === 'goals' && (
          <GoalsTab
            data={data}
            onAddGoal={addGoal}
            onToggleGoalStep={toggleGoalStep}
            onAddGoalStep={addGoalStep}
            onUpdateGoalProgress={updateGoalProgress}
            onDeleteGoal={deleteGoal}
          />
        )}
        {activeTab === 'todo' && (
          <TodoTab
            data={data}
            onAddTodoItem={addTodoItem}
            onToggleTodoItem={toggleTodoItem}
            onDeleteTodoItem={deleteTodoItem}
            onAddList={addTodoList}
            onMoveToToday={moveToToday}
          />
        )}
        {activeTab === 'journal' && (
          <JournalTab
            data={data}
            onAddJournalEntry={addJournalEntry}
            onDeleteJournalEntry={deleteJournalEntry}
            onLogMood={logMood}
          />
        )}
        {activeTab === 'world' && (
          <MyWorldTab data={data} onUpdateData={updateData} />
        )}
        {activeTab === 'reset' && (
          <MonthlyResetTab data={data} onUpdateData={updateData} />
        )}
        {activeTab === 'future' && (
          <FutureSelfTab
            data={data}
            onAddFutureLetter={addFutureLetter}
            onDeleteFutureLetter={deleteFutureLetter}
          />
        )}
      </main>

      {/* Theme & Data Modal */}
      {showThemeModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10, 6, 12, 0.65)',
            backdropFilter: 'blur(10px)',
            zIndex: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setShowThemeModal(false)}
        >
          <div
            className="glass-card fade-in-up"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 480, width: '100%', padding: 26, position: 'relative' }}
          >
            <button
              onClick={() => setShowThemeModal(false)}
              style={{ position: 'absolute', top: 18, right: 18, color: 'var(--text-muted)' }}
            >
              <X size={18} />
            </button>
            <span className="micro-label">STYLE &amp; DATA</span>
            <h3 className="serif" style={{ fontSize: 28, marginTop: 6, marginBottom: 16 }}>
              Switch your palette anytime
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(105px, 1fr))', gap: 10 }}>
              {THEMES.map((t) => {
                const active = t.id === themeId;
                return (
                  <button
                    key={t.id}
                    onClick={() => setThemeId(t.id)}
                    style={{
                      padding: '12px 8px',
                      borderRadius: 14,
                      background: active ? 'var(--surface-strong)' : 'rgba(0,0,0,0.16)',
                      border: active ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        background: t.swatchBg,
                        border: '2px solid rgba(255,255,255,0.28)',
                      }}
                    />
                    <span style={{ fontSize: 11, textAlign: 'center', color: 'var(--text-primary)' }}>
                      {t.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
                marginTop: 22,
                paddingTop: 16,
                borderTop: '1px solid var(--border)',
              }}
            >
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  className="pill-btn pill-btn-ghost"
                  style={{ fontSize: 12, padding: '8px 12px' }}
                  onClick={() => {
                    setShowThemeModal(false);
                    setShowInstallPopup(true);
                  }}
                >
                  <Sparkles size={13} /> Install Web App
                </button>
                <button
                  className="pill-btn pill-btn-ghost"
                  style={{ fontSize: 12, padding: '8px 12px' }}
                  onClick={handleExportData}
                >
                  <Download size={13} /> Export JSON
                </button>
                <button
                  className="pill-btn pill-btn-ghost"
                  style={{ fontSize: 12, padding: '8px 12px' }}
                  onClick={handleResetAll}
                >
                  <Trash2 size={13} /> Start fresh
                </button>
              </div>
              <button
                className="pill-btn pill-btn-primary"
                style={{ fontSize: 12, padding: '8px 18px' }}
                onClick={() => setShowThemeModal(false)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
