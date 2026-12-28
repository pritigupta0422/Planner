export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getLast7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const dt = new Date();
    dt.setDate(dt.getDate() - i);
    days.push({
      dateKey: getTodayKey(dt),
      label: dt.toLocaleDateString('en-US', { weekday: 'short' }),
      isToday: i === 0,
    });
  }
  return days;
}

export function getLastNMonths(count = 6) {
  const months = [];
  const now = new Date();
  for (let i = count - 1; i >= 0; i--) {
    const dt = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    months.push({
      monthKey: `${y}-${m}`,
      label: dt.toLocaleDateString('en-US', { month: 'short' }),
      fullLabel: dt.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      isCurrent: i === 0,
    });
  }
  return months;
}

export const FLOATING_THOUGHTS = [
  'Drink 2L water',
  '20-min walk',
  'Clean my desk',
  'Water the plants',
  'Call family',
  'Pay monthly bills',
  'Workout',
  'Write in journal',
  'Save money',
  'Read 10 pages',
  'Cook dinner at home',
  'Reply to messages',
  'Grocery shopping',
  'Stretch 10 min',
  'Sleep 8 hours',
  'Finish work tasks',
  'Organize inbox',
  'Evening skincare',
  'Book appointment',
  'Plan tomorrow',
  'Learn something new',
  'Laundry day',
  'No phone before bed',
  'Take vitamins',
];

export const AFFIRMATIONS = [
  'Time is the most precious thing you own. Treat it gently.',
  'Small, consistent actions every day build a life you are proud of.',
  'Leave room for rest — clarity grows in unhurried space.',
  'You are the author, the architect, and the greatest project of your life.',
  'Progress does not have to be loud to be real.',
  'Focus on one meaningful thing today, and give it your calm attention.',
  'I deserve peace, softness, and good things to find me easily.',
  'I am allowed to grow at my own pace without rushing.',
  'Everything I am working toward is slowly making its way to me.',
  'My energy is precious; I protect it with kindness and boundaries.',
];

export const DEFAULT_BINGO_TILES = [
  '20-min hot shower or bath',
  'Read 20 pages',
  'Zero-screen morning hour',
  'Cook a comforting meal',
  'Fresh bedsheets',
  'Walk in sunlight',
  'Hydrate 8 glasses',
  'Tidy one cozy corner',
  'Listen to favorite album',
  'Journal without filter',
  'Say no to something draining',
  '10-min gentle stretch',
  'Skincare ritual',
  'Call someone you love',
  'Early bedtime (by 11 PM)',
  'Treat yourself to tea/coffee',
];

export const DEFAULT_RESET_CHECKLIST = [
  'Clear camera roll & desktop clutter',
  'Review monthly expenses & pay bills',
  'Wash bedding & refresh bedroom',
  'Clean out fridge & plan groceries',
  'Review habits & goals progress',
  'Pick top 3 intentions for next month',
];

export const ONBOARDING_GOALS = [
  { title: 'Exercise 3x a week', category: 'Health', target: '150 workouts' },
  { title: 'Save an emergency fund', category: 'Money', target: 'Monthly savings' },
  { title: 'Read 12 books this year', category: 'Creative', target: '12 books' },
  { title: 'Cook healthy meals at home', category: 'Health', target: '5x / week' },
  { title: 'Plan a weekend trip', category: 'Travel', target: '3 steps' },
  { title: 'Declutter & organize home', category: 'Life', target: 'Room by room' },
];

export const ONBOARDING_HABITS = [
  { title: 'Drink 8 glasses of water', category: 'Health' },
  { title: 'Walk 20 minutes', category: 'Health' },
  { title: 'Stretch 10 minutes', category: 'Health' },
  { title: 'Sleep by 11:00 PM', category: 'Health' },
  { title: 'Read 10 pages', category: 'Mind' },
  { title: 'No phone after 22:00', category: 'Mind' },
  { title: 'Journal 5 minutes', category: 'Mind' },
  { title: 'Cook at home', category: 'Health' },
  { title: 'Take daily vitamins', category: 'Vitamins' },
  { title: 'Tidy desk before bed', category: 'Mind' },
];

export function createEmptyData(userName = '') {
  return {
    userName,
    energyToday: 70,
    waterGlasses: 0,
    affirmationIndex: 0,
    historyByDate: {},
    todayTasks: [],
    habits: [],
    goals: [],
    todoLists: {
      Personal: [],
      Work: [],
      Shopping: [],
      Errands: [],
      Study: [],
    },
    journalEntries: [],
    futureLetters: [],
    moodLogs: [],
    bucketList: [],
    readingList: [],
    wishlist: [],
    watchlist: [],
    playlists: [],
    dreamTravel: [],
    proudOf: [],
    bingoTiles: DEFAULT_BINGO_TILES.map((label, i) => ({
      id: `bingo_${i}`,
      label,
      done: false,
    })),
    monthlyResets: {},
  };
}

export function createStarterTemplate(userName = '') {
  const todayKey = getTodayKey();
  const todayTasks = [
    {
      id: 't1',
      title: 'Plan top 3 priorities for today',
      time: '09:00 AM',
      period: 'morning',
      list: 'Personal',
      done: false,
    },
    {
      id: 't2',
      title: 'Deep work / study focus block (45 min)',
      time: '10:30 AM',
      period: 'morning',
      list: 'Work',
      done: false,
    },
    {
      id: 't3',
      title: 'Reply to important messages & emails',
      time: '02:00 PM',
      period: 'afternoon',
      list: 'Work',
      done: false,
    },
    {
      id: 't4',
      title: 'Grocery run & prep dinner',
      time: '06:00 PM',
      period: 'evening',
      list: 'Shopping',
      done: false,
    },
    {
      id: 't5',
      title: '20-min walk or stretch',
      time: '07:30 PM',
      period: 'evening',
      list: 'Personal',
      done: false,
    },
  ];

  const habits = [
    { id: 'h1', title: 'Drink 8 glasses of water', category: 'Health', doneToday: false, week: [false, false, false, false, false, false, false] },
    { id: 'h2', title: 'Walk 20 minutes', category: 'Health', doneToday: false, week: [false, false, false, false, false, false, false] },
    { id: 'h3', title: 'Read 10 pages', category: 'Mind', doneToday: false, week: [false, false, false, false, false, false, false] },
    { id: 'h4', title: 'Cook at home', category: 'Health', doneToday: false, week: [false, false, false, false, false, false, false] },
    { id: 'h5', title: 'Sleep by 11:00 PM', category: 'Health', doneToday: false, week: [false, false, false, false, false, false, false] },
    { id: 'h6', title: 'Take daily vitamins', category: 'Vitamins', doneToday: false, week: [false, false, false, false, false, false, false] },
  ];

  const goals = [
    {
      id: 'g1',
      category: 'Health',
      title: 'Exercise 3x a week',
      subtitle: '0 of 3 steps complete',
      progress: 0,
      steps: [
        { id: 'gs1', title: 'Pick 3 workout days on calendar', done: false },
        { id: 'gs2', title: 'Complete first week of workouts', done: false },
        { id: 'gs3', title: 'Stay consistent for 1 month', done: false },
      ],
    },
    {
      id: 'g2',
      category: 'Money',
      title: 'Build an emergency fund',
      subtitle: '0 of 2 steps complete',
      progress: 0,
      steps: [
        { id: 'gs4', title: 'Set a monthly auto-transfer amount', done: false },
        { id: 'gs5', title: 'Track monthly expenses for 30 days', done: false },
      ],
    },
    {
      id: 'g3',
      category: 'Life',
      title: 'Declutter & organize home',
      subtitle: '0 of 3 steps complete',
      progress: 0,
      steps: [
        { id: 'gs6', title: 'Clear desk and workspace', done: false },
        { id: 'gs7', title: 'Organize wardrobe', done: false },
        { id: 'gs8', title: 'Donate unused items', done: false },
      ],
    },
  ];

  return {
    userName,
    energyToday: 70,
    waterGlasses: 0,
    affirmationIndex: 0,
    historyByDate: {
      [todayKey]: {
        energy: 70,
        water: 0,
        tasksDone: 0,
        tasksTotal: todayTasks.length,
        habitsDone: 0,
        habitsTotal: habits.length,
      },
    },
    todayTasks,
    habits,
    goals,
    todoLists: {
      Personal: [{ id: 'td1', title: 'Call family this weekend', done: false }],
      Work: [{ id: 'td2', title: 'Review upcoming week schedule', done: false }],
      Shopping: [
        { id: 'td3', title: 'Fresh fruit & vegetables', done: false },
        { id: 'td4', title: 'Oat milk & coffee', done: false },
      ],
      Errands: [{ id: 'td5', title: 'Pay electricity & internet bill', done: false }],
      Study: [],
    },
    journalEntries: [],
    futureLetters: [],
    moodLogs: [],
    bucketList: [],
    readingList: [],
    wishlist: [],
    watchlist: [],
    playlists: [],
    dreamTravel: [],
    proudOf: [],
    bingoTiles: DEFAULT_BINGO_TILES.map((label, i) => ({
      id: `bingo_${i}`,
      label,
      done: false,
    })),
    monthlyResets: {},
  };
}
