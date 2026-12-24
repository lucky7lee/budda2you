import { PracticeProgress } from '../types/dharma';

const PRACTICE_KEY = 'budda2you_practice_v1';

function toIsoDay(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayIso(todayIso: string): string {
  const [y, m, d] = todayIso.split('-').map(Number);
  const prev = new Date(y, m - 1, d - 1);
  return toIsoDay(prev);
}

export function loadPracticeProgress(): PracticeProgress {
  try {
    const raw = localStorage.getItem(PRACTICE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const completedDates: string[] = Array.isArray(parsed.completedDates)
        ? parsed.completedDates.filter((x: unknown) => typeof x === 'string')
        : [];
      return {
        completedDates,
        totalBeads: typeof parsed.totalBeads === 'number' ? parsed.totalBeads : completedDates.length,
        currentStreak: typeof parsed.currentStreak === 'number' ? parsed.currentStreak : 0,
        bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
        lastCompletedDate:
          typeof parsed.lastCompletedDate === 'string' ? parsed.lastCompletedDate : null,
      };
    }
  } catch {
    // ignore
  }
  return {
    completedDates: [],
    totalBeads: 0,
    currentStreak: 0,
    bestStreak: 0,
    lastCompletedDate: null,
  };
}

export function completeTodayMerit(todayIso: string): PracticeProgress {
  const cur = loadPracticeProgress();
  if (cur.completedDates.includes(todayIso)) {
    return cur;
  }

  const yesterdayIso = getYesterdayIso(todayIso);
  const nextStreak =
    cur.lastCompletedDate === yesterdayIso ? cur.currentStreak + 1 : 1;
  const nextBest = Math.max(cur.bestStreak, nextStreak);
  const nextCompleted = [...cur.completedDates, todayIso].slice(-365);

  const updated: PracticeProgress = {
    completedDates: nextCompleted,
    totalBeads: cur.totalBeads + 1,
    currentStreak: nextStreak,
    bestStreak: nextBest,
    lastCompletedDate: todayIso,
  };

  try {
    localStorage.setItem(PRACTICE_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }

  return updated;
}

export function rollOneMalaBead(): PracticeProgress {
  const cur = loadPracticeProgress();
  const updated: PracticeProgress = {
    ...cur,
    totalBeads: cur.totalBeads + 1,
  };
  try {
    localStorage.setItem(PRACTICE_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function getLotusStage(totalBeads: number): {
  stage: number; // 1..5
  emoji: string;
} {
  if (totalBeads >= 21) return { stage: 5, emoji: '🪷' };
  if (totalBeads >= 10) return { stage: 4, emoji: '🌸' };
  if (totalBeads >= 4) return { stage: 3, emoji: '🌷' };
  if (totalBeads >= 1) return { stage: 2, emoji: '🌱' };
  return { stage: 1, emoji: '🫘' };
}
