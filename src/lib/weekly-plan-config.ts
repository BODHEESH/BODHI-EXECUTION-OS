/**
 * Weekly Plan Configuration
 * Based on your 60-day execution plan
 */

export type DayOfWeek = 'SUNDAY' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY';

export interface DayPlan {
  day: DayOfWeek;
  emoji: string;
  color: string;
  morningTask: string;
  morningTaskDetail: string;
  eveningTask: string;
  eveningTaskDetail: string;
  fitnessTask: string;
  goal: string;
  specialNotes?: string;
}

// 90-DAY FOCUS PLAN (Dec 2026 - Feb 2027)
// Bet 1 (business): Bodhi Learn -> production + first paying institution
// Bet 2 (creator):  Bodhi Tech Talks -> build Bodhi Learn in public
// Cash engine:      Ahana job + Bodhi Vastra (maintain only)
// Everything else is PARKED until the 90-day review.
// Note: DB keys are reused to avoid a migration; labels show the meaning.
export const DAILY_NON_NEGOTIABLES = [
  { key: 'deepWorkDone', label: 'ONE focus block (45 min, any time)', icon: '🔥' },
  { key: 'contentWorkDone', label: 'One content step (script/record/edit/post)', icon: '🎬' },
  { key: 'gymWalkDone', label: 'Walk 20 min', icon: '🚶' },
  { key: 'sleepBefore11', label: 'Laptop closed by 11 PM', icon: '🌙' },
  { key: 'wake530', label: 'Family time, phone away', icon: '👨‍👩‍👧' },
];

export const WEEKLY_PLAN: Record<DayOfWeek, DayPlan> = {
  SUNDAY: {
    day: 'SUNDAY',
    emoji: '🟢',
    color: 'from-green-600 to-emerald-600',
    morningTask: 'Bodhi Vastra',
    morningTaskDetail: 'Run clothing business as usual. No new features.',
    eveningTask: 'Weekly Review (20 min)',
    eveningTaskDetail: 'Did I publish? Did Bodhi Learn move? Pick next week: 2 shorts + 1 build task.',
    fitnessTask: 'Rest',
    goal: 'Review done + next week picked',
    specialNotes: 'No new projects. New ideas go to the Parked list.',
  },
  MONDAY: {
    day: 'MONDAY',
    emoji: '🔵',
    color: 'from-blue-600 to-cyan-600',
    morningTask: 'Bodhi Learn: Build',
    morningTaskDetail: '45 min: one feature/agent toward production (this is your agent learning).',
    eveningTask: 'Light',
    eveningTaskDetail: 'Note what you built: it becomes content.',
    fitnessTask: 'Walk',
    goal: 'One Bodhi Learn feature moved forward',
  },
  TUESDAY: {
    day: 'TUESDAY',
    emoji: '🟣',
    color: 'from-purple-600 to-pink-600',
    morningTask: 'Content: Script',
    morningTaskDetail: 'Script Short #1 from what you built Monday (Malayalam/English).',
    eveningTask: 'Record',
    eveningTaskDetail: 'Record Short #1. Done beats perfect.',
    fitnessTask: 'Walk',
    goal: 'Short #1 recorded',
  },
  WEDNESDAY: {
    day: 'WEDNESDAY',
    emoji: '🟠',
    color: 'from-orange-600 to-amber-600',
    morningTask: 'Bodhi Learn: Build',
    morningTaskDetail: '45 min: next feature, deploy, or Docker/agent setup for it.',
    eveningTask: 'Edit + Post',
    eveningTaskDetail: 'Simple edit, post Short #1 (YT Shorts + Insta).',
    fitnessTask: 'Walk',
    goal: 'Short #1 published + build moved',
  },
  THURSDAY: {
    day: 'THURSDAY',
    emoji: '🟡',
    color: 'from-yellow-600 to-orange-600',
    morningTask: 'Bodhi Learn: Sales',
    morningTaskDetail: 'Contact 2 institutions / tutors. Demo, feedback, pricing.',
    eveningTask: 'LinkedIn',
    eveningTaskDetail: '1 LinkedIn post about the build or a lesson.',
    fitnessTask: 'Walk',
    goal: '2 institution contacts + 1 LinkedIn post',
  },
  FRIDAY: {
    day: 'FRIDAY',
    emoji: '🔴',
    color: 'from-red-600 to-rose-600',
    morningTask: 'Bodhi Learn: Build',
    morningTaskDetail: '45 min: fix what institutions asked for.',
    eveningTask: 'Content: Short #2',
    eveningTaskDetail: 'Script + record Short #2.',
    fitnessTask: 'Walk',
    goal: 'Short #2 recorded',
    specialNotes: 'Light day if the week was heavy. Never miss twice.',
  },
  SATURDAY: {
    day: 'SATURDAY',
    emoji: '🟤',
    color: 'from-amber-700 to-orange-700',
    morningTask: 'Catch-up / Batch',
    morningTaskDetail: 'Edit + post Short #2. Catch up on anything missed.',
    eveningTask: 'Bodhi Vastra',
    eveningTaskDetail: 'Clothing business.',
    fitnessTask: 'Family / Cricket',
    goal: 'Short #2 published',
  },
};

export const WEEKLY_OUTPUT_TARGETS = {
  content: [
    { label: '2 Shorts on Bodhi Tech Talks (YT + Insta)', key: 'shorts' },
    { label: '1 LinkedIn post', key: 'reels' },
  ],
  health: [
    { label: '5 walks (20 min)', key: 'walks' },
  ],
  business: [
    { label: 'Bodhi Learn: 3 build blocks', key: 'ecommerceProgress' },
    { label: 'Bodhi Learn: 2 institution contacts', key: 'printerPractice' },
  ],
};

export const BURNOUT_PREVENTION_RULES = [
  '❌ No new projects or channels for 90 days',
  '❌ No new features in Execution OS',
  '🔁 Never miss twice: after a miss, do the smallest version',
  '🅿️ PARKED: Busundo, Sheru Jump, Voice of Bodhi, Stickman, Anu Bodhi schedule, blogs, trading, Bodhi AI/Voice, B.Tech',
  '🎨 Hobbies (cricket, poetry, drawing, scripts) = for joy, no targets',
];

export function getDayOfWeek(date: Date): DayOfWeek {
  const days: DayOfWeek[] = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  return days[date.getDay()];
}

export function getTodayPlan(): DayPlan {
  const today = getDayOfWeek(new Date());
  return WEEKLY_PLAN[today];
}

export function getWeekDates(startDate?: Date): { date: string; dayOfWeek: DayOfWeek }[] {
  const start = startDate || new Date();
  const dates: { date: string; dayOfWeek: DayOfWeek }[] = [];
  
  // Get start of week (Sunday)
  const dayOfWeek = start.getDay();
  const diff = start.getDate() - dayOfWeek;
  const sunday = new Date(start.setDate(diff));
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(sunday);
    date.setDate(sunday.getDate() + i);
    // Use local timezone formatting
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    dates.push({
      date: `${year}-${month}-${day}`,
      dayOfWeek: getDayOfWeek(date),
    });
  }
  
  return dates;
}

export function calculateWeeklyScore(weekData: any[]): {
  totalScore: number;
  maxScore: number;
  percentage: number;
  breakdown: {
    deepWork: number;
    content: number;
    fitness: number;
    sleep: number;
    wake: number;
  };
} {
  const breakdown = {
    deepWork: 0,
    content: 0,
    fitness: 0,
    sleep: 0,
    wake: 0,
  };
  
  weekData.forEach(day => {
    if (day.deepWorkDone) breakdown.deepWork++;
    if (day.contentWorkDone) breakdown.content++;
    if (day.gymWalkDone) breakdown.fitness++;
    if (day.sleepBefore11) breakdown.sleep++;
    if (day.wake530) breakdown.wake++;
  });
  
  const totalScore = Object.values(breakdown).reduce((sum, val) => sum + val, 0);
  const maxScore = weekData.length * 5; // 5 non-negotiables per day
  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  
  return {
    totalScore,
    maxScore,
    percentage,
    breakdown,
  };
}
