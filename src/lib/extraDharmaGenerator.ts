import {
  DharmaResultData,
  ExtraDharmaData,
  LanguageCode,
} from '../types/dharma';
import { createPRNG, makeHash } from './buddhistData';
import { DIRECTIONS_12 } from './dharmaKnowledgeBank';
import {
  EXTRA_CONNECTION_TIPS_KO,
  EXTRA_PRACTICE_POINTS_KO,
  EXTRA_TIME_SLOTS_KO,
  TEMPLE_FOODS_LARGE,
  TEMPLE_TEAS_LARGE,
  ZEN_MOTTOS_LARGE,
} from './extraDharmaBank';
import { pickAvoidingRecent } from './historyGuard';
import { getUserBirthInfo, ZODIAC_I18N } from './myeongri';

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

export function generateExtraDharma(
  result: DharmaResultData,
  lang: LanguageCode
): ExtraDharmaData {
  const seed = makeHash(
    `extra|${result.myeongri.isoDate}|${result.user.name}|${result.user.birthDate}|${result.metrics.capturedAt.slice(0, 16)}|${result.metrics.smileScore}`
  );
  const rand = createPRNG(seed);
  const birthInfo = getUserBirthInfo(result.user.birthDate, new Date(), lang);
  const isNoScan = result.scanMode === 'no-scan';
  const m = result.metrics;

  // 1. 4개 마음 구역 살핌 (실제 스캔된 눈썹·눈매·코·미소·삼정 + 사주 오행 반영)
  const mindZones =
    lang === 'ko'
      ? [
          {
            id: 'forehead' as const,
            label: isNoScan ? '지혜의 결 (이마 · 생각)' : `이마 · 눈썹 (${m.eyebrowShape})`,
            tag: m.tensionScore >= 45 ? '잠시 힘을 빼면 맑아지는 자리' : '트이고 편안한 지혜의 자리',
            score: Math.min(98, Math.max(70, Math.round(92 - m.tensionScore * 0.28))),
            reading:
              m.tensionScore >= 45
                ? `책임감과 깊은 생각이 모여 미간에 살짝 힘이 들어가 있습니다. 눈을 감고 미간 사이가 넓어진다고 상상하며 숨을 내쉬면, 타고난 ${result.saju.birthElementLabel} 기운의 지혜가 한층 또렷해집니다.`
                : isNoScan
                ? `오늘의 ${result.saju.sipshinName} 흐름과 함께 생각의 창이 맑게 열려 있습니다. 복잡한 일도 핵심 한 줄로 정리해 보면 시원한 해법이 떠오릅니다.`
                : `${m.eyebrowShape}과 편안한 이마선 덕분에 생각이 맑게 정돈되어 있습니다. 중요한 계획이나 배움을 차분히 정리하기에 좋은 상태입니다.`,
          },
          {
            id: 'eyes' as const,
            label: isNoScan ? '자비의 결 (눈빛 · 시선)' : `눈빛 (${m.eyeTilt})`,
            tag: m.vitalityScore >= 75 ? '또렷하고 따뜻한 연꽃 눈빛' : '부드러운 휴식이 어울리는 눈빛',
            score: Math.min(98, Math.max(72, m.vitalityScore)),
            reading:
              m.vitalityScore >= 75
                ? `눈빛의 맑기(${m.vitalityScore}점)가 좋아 상대방의 진심을 잘 알아보고 신뢰를 얻기 좋습니다. 오늘 만나는 인연마다 따뜻한 눈맞춤을 건네 보세요.`
                : '눈에 작은 피로가 머물러 있습니다. 1시간마다 잠시 먼 풍경이나 초록 나무를 바라보며 눈과 마음에 시원한 쉼을 선물해 주세요.',
          },
          {
            id: 'nose' as const,
            label: isNoScan ? '중심의 결 (호흡 · 뚝심)' : `코 · 호흡 (${m.noseType.split(' (')[0]})`,
            tag: `삼정 중심 · ${result.saju.harmonyLabel}`,
            score: Math.min(97, Math.max(74, m.wealthZoneScore)),
            reading:
              '호흡이 드나드는 코는 마음의 중심과 복덕이 머무는 기둥입니다. 오늘 중요한 선택 앞에서는 코끝으로 들어오는 맑은 숨결을 세 번만 천천히 느껴 보세요.',
          },
          {
            id: 'mouth' as const,
            label: isNoScan ? '복덕의 결 (말씨 · 미소)' : '입가 · 하관 (다정한 말과 복덕)',
            tag: m.smileScore >= 55 ? `복을 부르는 온화한 미소 (${m.smileScore}%)` : '살짝 미소 지으면 열릴 복덕',
            score: Math.min(99, Math.max(70, Math.round(68 + m.smileScore * 0.3))),
            reading:
              '불교에서는 따뜻한 말 한마디(애어·愛語)를 재물 없이도 베풀 수 있는 가장 귀한 공덕으로 여깁니다. 입꼬리를 살짝 올리고 건네는 부드러운 인사가 오늘의 복을 불러옵니다.',
          },
        ]
      : [
          {
            id: 'forehead' as const,
            label: 'Forehead · Clarity & Ease',
            tag: m.tensionScore >= 45 ? 'Soften & Breathe' : 'Open Calm Clarity',
            score: Math.min(98, Math.max(70, Math.round(92 - m.tensionScore * 0.3))),
            reading: 'Relaxing the space between your brows clears overthinking and invites calm discernment.',
          },
          {
            id: 'eyes' as const,
            label: 'Eyes · Compassion & Presence',
            tag: 'Warm Mindful Gaze',
            score: Math.min(98, Math.max(72, m.vitalityScore)),
            reading: 'A gentle gaze builds immediate warmth and quiet trust in every conversation today.',
          },
          {
            id: 'nose' as const,
            label: 'Center · Grounded Breath',
            tag: result.saju.harmonyLabel,
            score: Math.min(97, Math.max(74, m.wealthZoneScore)),
            reading: 'Three slow breaths through the nose anchor your decisions in calm steadiness.',
          },
          {
            id: 'mouth' as const,
            label: 'Smile · Kind Speech',
            tag: 'Gentle Words',
            score: Math.min(99, Math.max(70, Math.round(68 + m.smileScore * 0.3))),
            reading: 'Kind speech is one of the highest forms of generosity—one warm greeting brightens the whole day.',
          },
        ];

  // 2. 시간대별 마음 흐름 (조합형 뱅크)
  const slotDefs =
    lang === 'ko'
      ? (['morning', 'afternoon', 'evening', 'night'] as const).map((id) => ({
          id,
          label: EXTRA_TIME_SLOTS_KO[id].label,
          timeRange: EXTRA_TIME_SLOTS_KO[id].timeRange,
          summary: pick(EXTRA_TIME_SLOTS_KO[id].summaries, rand),
          detail: pick(EXTRA_TIME_SLOTS_KO[id].details, rand),
        }))
      : [
          { id: 'morning' as const, label: 'Morning', timeRange: '06:00 – 11:00', summary: 'Set a clear, gentle intention', detail: 'Begin with a slow breath and calm pace; clarity flows naturally through the morning.' },
          { id: 'afternoon' as const, label: 'Afternoon', timeRange: '11:00 – 16:00', summary: 'Warm harmony with people around you', detail: 'Deep listening and soft words open smooth cooperation.' },
          { id: 'evening' as const, label: 'Evening', timeRange: '16:00 – 20:00', summary: 'Unwind tension with gratitude', detail: 'Set down the day’s hurry and acknowledge the effort you gave.' },
          { id: 'night' as const, label: 'Night', timeRange: '20:00 – 24:00', summary: 'Quiet stillness and restorative rest', detail: 'Dim the lights and rest peacefully with a calm heart.' },
        ];

  const scores = slotDefs.map(() => 76 + Math.floor(rand() * 21));
  const maxScore = Math.max(...scores);
  const goldenIdx = Math.max(0, scores.indexOf(maxScore));

  const timeSlots = slotDefs.map((s, idx) => ({
    ...s,
    score: scores[idx],
    isGolden: idx === goldenIdx,
  }));

  // 3. 실제 사주 삼합(4칸/8칸) + 육합 기반 좋은 인연 띠 & 방위
  const zList = ZODIAC_I18N[lang];
  const ally1 = zList[(birthInfo.zodiacIdx + 4) % 12];
  const ally2 = zList[(birthInfo.zodiacIdx + 8) % 12];
  const ally3 = zList[(birthInfo.zodiacIdx + 3) % 12];

  const koConnTip = pick(EXTRA_CONNECTION_TIPS_KO, rand);
  const connectionGuide =
    lang === 'ko'
      ? {
          goodZodiacs: [ally1, ally2, ally3],
          luckyDirection: pick(DIRECTIONS_12.ko, rand),
          connectionSummary: koConnTip.summary,
          connectionTip: koConnTip.tip,
        }
      : {
          goodZodiacs: [ally1, ally2, ally3],
          luckyDirection: pick(DIRECTIONS_12[lang], rand),
          connectionSummary: 'A warm first greeting deepens meaningful bonds today',
          connectionTip: 'Notice one good quality in each person you meet today; gentle understanding invites generous support.',
        };

  // 4. 일상 속 3가지 마음 수행 (말·마음·행동 다변화 조합)
  const practicePoints =
    lang === 'ko'
      ? [
          { id: 'speech' as const, title: '말의 수행 (부드러운 말씨)', ...pick(EXTRA_PRACTICE_POINTS_KO.speech, rand) },
          { id: 'mind' as const, title: '마음의 수행 (비움과 알아차림)', ...pick(EXTRA_PRACTICE_POINTS_KO.mind, rand) },
          { id: 'action' as const, title: '행동의 수행 (작은 베풂)', ...pick(EXTRA_PRACTICE_POINTS_KO.action, rand) },
        ]
      : [
          { id: 'speech' as const, title: 'Practice of Speech', highlight: 'Pause one beat before replying', detail: 'A calm, unhurried voice softens friction and keeps every conversation warm.' },
          { id: 'mind' as const, title: 'Practice of Mind', highlight: 'Let passing worries drift like clouds', detail: 'Simply noticing a worry without fighting it restores clear inner space.' },
          { id: 'action' as const, title: 'Practice of Action', highlight: 'Bring quiet care to one small tidy act', detail: 'Straightening your desk or shoes mindfully steadies the rhythm of your whole day.' },
        ];

  const zenPool = ZEN_MOTTOS_LARGE[lang];
  const zenIdx = pickAvoidingRecent('zenMottos', zenPool.length, rand, false);

  return {
    lang,
    mindZones,
    timeSlots,
    goldenTimeLabel: `${timeSlots[goldenIdx].label} (${timeSlots[goldenIdx].timeRange})`,
    connectionGuide,
    practicePoints,
    templeBonus: {
      templeFood: pick(TEMPLE_FOODS_LARGE[lang], rand),
      teaRecommendation: pick(TEMPLE_TEAS_LARGE[lang], rand),
      zenMotto: zenPool[zenIdx],
    },
  };
}
