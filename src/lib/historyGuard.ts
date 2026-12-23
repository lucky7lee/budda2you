/**
 * 최근 본 핵심 콘텐츠(법구, 수호 문구, 공덕 미션, 발원문 등) 중복 방지 히스토리 저장소
 * 같은 사용자가 며칠 연속으로 스캔하거나 다시 스캔할 때 이미 최근에 본 항목을 자동으로 회피합니다.
 */

const HISTORY_KEY = 'budda2you_seen_history_v1';
const MAX_RECENT = 36;

interface SeenHistoryStore {
  scriptures: number[];
  talismans: number[];
  missions: number[];
  prayers: number[];
  headlines: number[];
  zenMottos: number[];
}

export type HistoryCategory = keyof SeenHistoryStore;

function loadHistory(): SeenHistoryStore {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        scriptures: Array.isArray(parsed.scriptures) ? parsed.scriptures : [],
        talismans: Array.isArray(parsed.talismans) ? parsed.talismans : [],
        missions: Array.isArray(parsed.missions) ? parsed.missions : [],
        prayers: Array.isArray(parsed.prayers) ? parsed.prayers : [],
        headlines: Array.isArray(parsed.headlines) ? parsed.headlines : [],
        zenMottos: Array.isArray(parsed.zenMottos) ? parsed.zenMottos : [],
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    scriptures: [],
    talismans: [],
    missions: [],
    prayers: [],
    headlines: [],
    zenMottos: [],
  };
}

function saveHistory(store: SeenHistoryStore): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(store));
  } catch {
    // ignore
  }
}

/**
 * 전체 길이(poolLen) 중에서 최근 보지 않은 인덱스를 우선 선정하고 기록합니다.
 * record=false인 경우(예: 언어 전환 재렌더링)에는 기록을 건드리지 않고 결정론적으로 선택합니다.
 */
export function pickAvoidingRecent(
  category: HistoryCategory,
  poolLen: number,
  rand: () => number,
  record = true
): number {
  if (poolLen <= 1) return 0;

  const store = loadHistory();
  const recent = store[category];
  // 풀 크기의 최대 75%까지만 회피하여 항상 신선한 후보군 유지
  const windowLimit = Math.min(MAX_RECENT, Math.max(1, Math.floor(poolLen * 0.75)));
  const blocked = new Set(recent.slice(-windowLimit));

  const candidates: number[] = [];
  for (let i = 0; i < poolLen; i++) {
    if (!blocked.has(i)) candidates.push(i);
  }

  const chosen =
    candidates.length > 0
      ? candidates[Math.floor(rand() * candidates.length)]
      : Math.floor(rand() * poolLen);

  if (record) {
    store[category] = [...recent.filter((x) => x !== chosen), chosen].slice(-MAX_RECENT);
    saveHistory(store);
  }

  return chosen;
}
