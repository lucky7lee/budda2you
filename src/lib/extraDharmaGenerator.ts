import {
  DharmaResultData,
  ExtraDharmaData,
  LanguageCode,
} from '../types/dharma';
import { createPRNG, DIRECTIONS_I18N, makeHash } from './buddhistData';
import { getUserBirthInfo, ZODIAC_I18N } from './myeongri';

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

const TEMPLE_FOODS: Record<LanguageCode, string[]> = {
  ko: ['연잎밥과 된장국', '들깨 버섯탕', '제철 나물 비빔밥', '따뜻한 팥죽·단호박죽', '구운 두부와 간장 조림', '표고버섯 맑은 국수'],
  en: ['Lotus Leaf Rice & Doenjang Soup', 'Perilla Mushroom Stew', 'Seasonal Mountain Herb Bibimbap', 'Warm Pumpkin Porridge', 'Braised Tofu & Greens'],
  es: ['Arroz en hoja de loto', 'Sopa suave de setas', 'Bibimbap de verduras de temporada', 'Crema tibia de calabaza'],
  fr: ['Riz en feuille de lotus', 'Velouté de champignons', 'Bibimbap aux herbes de montagne', 'Potage doux au potiron'],
  ru: ['Рис в листе лотоса', 'Нежный грибной суп', 'Овощной пибимпап с травами', 'Тёплый тыквенный суп-пюре'],
};

const TEMPLE_TEAS: Record<LanguageCode, string[]> = {
  ko: ['은은한 연잎차', '따뜻한 국화차', '구수한 둥굴레차', '맑은 녹차(작설차)', '향긋한 대추차', '부드러운 매실차'],
  en: ['Lotus Leaf Tea', 'Warm Chrysanthemum Tea', 'Roasted Solomon’s Seal Tea', 'Clear Green Tea', 'Sweet Jujube Tea'],
  es: ['Té de hoja de loto', 'Infusión de crisantemo', 'Té verde suave', 'Té tibio de azufaifo'],
  fr: ['Thé de feuille de lotus', 'Infusion de chrysanthème', 'Thé vert clair', 'Infusion de jujube'],
  ru: ['Чай из листа лотоса', 'Тёплый чай с хризантемой', 'Мягкий зелёный чай', 'Чай с зизифусом'],
};

const ZEN_MOTTOS: Record<LanguageCode, string[]> = {
  ko: [
    '차가 식기 전에 한 모금 마시듯, 오늘의 평안도 지금 이 순간에 있습니다.',
    '달을 가리키는 손가락을 보지 말고, 하늘에 뜬 맑은 달을 보라.',
    '마음이 고요하면 바람 소리도 부처님의 법문으로 들립니다.',
    '한 걸음 늦추면 보이지 않던 길가의 작은 꽃이 눈에 들어옵니다.',
    '비운 찻잔에야 비로소 향기로운 새 차를 따를 수 있습니다.',
  ],
  en: [
    'Peace is already here—just like the warmth inside a freshly poured cup of tea.',
    'When the mind grows quiet, even the wind in the pines sounds like wisdom.',
    'Only an emptied teacup can welcome fresh, fragrant tea.',
    'Slowing down by one step reveals the quiet blossoms beside your path.',
  ],
  es: ['Cuando la mente se aquieta, hasta el viento entre los pinos enseña sabiduría.', 'Solo una taza vacía puede recibir té fresco y aromático.'],
  fr: ['Lorsque l’esprit s’apaise, même le vent dans les pins devient enseignement.', 'Seule une tasse vidée peut accueillir un thé nouveau.'],
  ru: ['Когда ум тих, даже ветер в соснах звучит как мудрое наставление.', 'Лишь в пустую чашку можно налить свежий ароматный чай.'],
};

export function generateExtraDharma(
  result: DharmaResultData,
  lang: LanguageCode
): ExtraDharmaData {
  const seed = makeHash(
    `extra|${result.myeongri.isoDate}|${result.user.name}|${result.user.birthDate}|${result.metrics.smileScore}`
  );
  const rand = createPRNG(seed);
  const birthInfo = getUserBirthInfo(result.user.birthDate, new Date(), lang);
  const isNoScan = result.scanMode === 'no-scan';

  // 1. 4개 마음 구역 살핌
  const m = result.metrics;
  const mindZones =
    lang === 'ko'
      ? [
          {
            id: 'forehead' as const,
            label: isNoScan ? '지혜의 결 (이마 · 생각)' : '이마 · 미간 (지혜와 여유)',
            tag: m.tensionScore >= 45 ? '잠시 힘을 빼면 맑아지는 자리' : '트이고 편안한 지혜의 자리',
            score: Math.min(98, Math.max(70, Math.round(92 - m.tensionScore * 0.3))),
            reading:
              m.tensionScore >= 45
                ? '생각과 책임감이 많아 미간에 살짝 힘이 모여 있습니다. 눈을 감고 미간 사이가 넓어진다고 상상하며 숨을 내쉬면 금세 맑아집니다.'
                : '이마와 미간이 편안하게 열려 있어 복잡한 일도 차분하게 정리하고 지혜로운 선택을 내리기 좋은 상태입니다.',
          },
          {
            id: 'eyes' as const,
            label: isNoScan ? '자비의 결 (눈빛 · 시선)' : '눈빛 (자비와 맑기)',
            tag: m.vitalityScore >= 75 ? '또렷하고 따뜻한 연꽃 눈빛' : '부드러운 휴식이 어울리는 눈빛',
            score: Math.min(98, Math.max(72, m.vitalityScore)),
            reading:
              m.vitalityScore >= 75
                ? '눈빛이 맑아 상대방의 진심을 잘 알아보고 신뢰를 얻기 좋습니다. 오늘 만나는 이들에게 따뜻한 시선을 건네 보세요.'
                : '눈에 작은 피로가 머물러 있습니다. 잠시 먼 풍경이나 초록 나무를 바라보며 눈과 마음을 함께 쉬어 주세요.',
          },
          {
            id: 'nose' as const,
            label: isNoScan ? '중심의 결 (호흡 · 뚝심)' : '코 · 중심 (흔들림 없는 중심)',
            tag: '복덕을 차분히 지켜내는 기둥',
            score: Math.min(97, Math.max(74, m.wealthZoneScore)),
            reading:
              '호흡이 드나드는 코는 마음의 중심과 맞닿아 있습니다. 오늘 하루 중요한 선택 앞에서는 코끝으로 들어오는 숨결을 세 번만 느껴 보세요.',
          },
          {
            id: 'mouth' as const,
            label: isNoScan ? '복덕의 결 (말씨 · 미소)' : '입가 (다정한 말과 복덕)',
            tag: m.smileScore >= 55 ? '복을 부르는 온화한 미소' : '살짝 미소 지으면 열릴 복덕',
            score: Math.min(99, Math.max(70, Math.round(68 + m.smileScore * 0.3))),
            reading:
              '불교에서는 따뜻한 말 한마디(애어·愛語)를 가장 귀한 베풂으로 여깁니다. 입꼬리를 살짝 올리고 건네는 부드러운 인사가 오늘의 복을 불러옵니다.',
          },
        ]
      : [
          {
            id: 'forehead' as const,
            label: 'Forehead · Clarity & Ease',
            tag: m.tensionScore >= 45 ? 'Soften & Breathe' : 'Open Calm Clarity',
            score: Math.min(98, Math.max(70, Math.round(92 - m.tensionScore * 0.3))),
            reading:
              'Relaxing the space between your brows clears overthinking and invites calm discernment.',
          },
          {
            id: 'eyes' as const,
            label: 'Eyes · Compassion & Presence',
            tag: 'Warm Mindful Gaze',
            score: Math.min(98, Math.max(72, m.vitalityScore)),
            reading:
              'A gentle gaze builds immediate warmth and quiet trust in every conversation today.',
          },
          {
            id: 'nose' as const,
            label: 'Center · Grounded Breath',
            tag: 'Steady Anchor',
            score: Math.min(97, Math.max(74, m.wealthZoneScore)),
            reading:
              'Three slow breaths through the nose anchor your decisions in calm steadiness.',
          },
          {
            id: 'mouth' as const,
            label: 'Smile · Kind Speech',
            tag: 'Gentle Words',
            score: Math.min(99, Math.max(70, Math.round(68 + m.smileScore * 0.3))),
            reading:
              'Kind speech is one of the highest forms of generosity—one warm greeting brightens the whole day.',
          },
        ];

  // 2. 시간대별 마음 흐름
  const slotDefs =
    lang === 'ko'
      ? [
          { id: 'morning' as const, label: '아침 수행', timeRange: '06:00 ~ 11:00', summary: '맑은 호흡으로 하루의 서원을 세우는 시간', detail: '서두르기보다 물 한 잔과 짧은 호흡으로 마음을 정돈하면 오전 일들이 막힘없이 풀립니다.' },
          { id: 'afternoon' as const, label: '낮의 조화', timeRange: '11:00 ~ 16:00', summary: '인연과 소통하며 따뜻한 선업을 쌓는 시간', detail: '주변 사람들과 부드럽게 협력하기 좋은 때입니다. 급한 결론보다 경청이 좋은 결과를 부릅니다.' },
          { id: 'evening' as const, label: '저녁 회향', timeRange: '16:00 ~ 20:00', summary: '하루의 긴장을 내려놓고 감사로 채우는 시간', detail: '마음이 분주해질 수 있는 퇴근 무렵, 어깨 힘을 풀고 오늘 잘해낸 작은 일들을 떠올려 보세요.' },
          { id: 'night' as const, label: '밤의 고요', timeRange: '20:00 ~ 24:00', summary: '번뇌를 비우고 깊은 평온에 드는 시간', detail: '휴대폰을 잠시 멀리 두고 따뜻한 차나 1분 싱잉볼 명상으로 하루를 고요히 마무리해 보세요.' },
        ]
      : [
          { id: 'morning' as const, label: 'Morning', timeRange: '06:00 – 11:00', summary: 'Set a clear, gentle intention', detail: 'Begin with a slow breath and calm pace; clarity flows naturally through the morning.' },
          { id: 'afternoon' as const, label: 'Afternoon', timeRange: '11:00 – 16:00', summary: 'Warm harmony with people around you', detail: 'Deep listening and soft words open smooth cooperation.' },
          { id: 'evening' as const, label: 'Evening', timeRange: '16:00 – 20:00', summary: 'Unwind tension with gratitude', detail: 'Set down the day’s hurry and acknowledge the effort you gave.' },
          { id: 'night' as const, label: 'Night', timeRange: '20:00 – 24:00', summary: 'Quiet stillness and restorative rest', detail: 'Dim the lights and rest peacefully with a calm heart.' },
        ];

  const scores = slotDefs.map(() => 76 + Math.floor(rand() * 21));
  const maxScore = Math.max(...scores);
  let goldenIdx = scores.indexOf(maxScore);
  if (goldenIdx < 0) goldenIdx = 0;

  const timeSlots = slotDefs.map((s, idx) => ({
    ...s,
    score: scores[idx],
    isGolden: idx === goldenIdx,
  }));

  // 3. 좋은 인연 띠 (삼합/육합 조화 띠)
  const zList = ZODIAC_I18N[lang];
  const ally1 = zList[(birthInfo.zodiacIdx + 4) % 12];
  const ally2 = zList[(birthInfo.zodiacIdx + 8) % 12];
  const ally3 = zList[(birthInfo.zodiacIdx + 3) % 12];

  const connectionGuide =
    lang === 'ko'
      ? {
          goodZodiacs: [ally1, ally2, ally3],
          luckyDirection: pick(DIRECTIONS_I18N.ko, rand),
          connectionSummary: '먼저 웃으며 안부를 건넬 때 귀한 선연이 이어지는 날',
          connectionTip:
            '상대의 부족함보다 좋은 점 한 가지를 먼저 바라봐 주세요. 내가 건넨 작은 이해심이 예상치 못한 따뜻한 도움으로 되돌아옵니다.',
        }
      : {
          goodZodiacs: [ally1, ally2, ally3],
          luckyDirection: pick(DIRECTIONS_I18N[lang], rand),
          connectionSummary: 'A warm first greeting deepens meaningful bonds today',
          connectionTip:
            'Notice one good quality in each person you meet today; gentle understanding invites generous support.',
        };

  // 4. 일상 속 3가지 마음 수행 (말·생각·행동)
  const practicePoints =
    lang === 'ko'
      ? [
          {
            id: 'speech' as const,
            title: '말의 수행 (부드러운 말씨)',
            highlight: '대답하기 전 한 박자만 여유를 두어 보세요',
            detail: '서두르지 않고 나지막한 목소리로 말하면 상대도 마음을 열고, 나 스스로도 후회 없는 하루를 보낼 수 있습니다.',
          },
          {
            id: 'mind' as const,
            title: '마음의 수행 (비움과 알아차림)',
            highlight: '지나간 아쉬움은 구름처럼 흘려보내세요',
            detail: '머릿속에 걱정이 떠오를 때 억지로 밀어내기보다 “아, 내가 지금 걱정하고 있구나” 하고 가볍게 알아차려 주는 것만으로 충분합니다.',
          },
          {
            id: 'action' as const,
            title: '행동의 수행 (작은 베풂)',
            highlight: '내 주변의 작은 정리 하나가 큰 복덕이 됩니다',
            detail: '책상 위를 깔끔히 정리하거나 신발을 가지런히 놓는 작은 정성 속에서 흐트러졌던 마음도 함께 반듯해집니다.',
          },
        ]
      : [
          {
            id: 'speech' as const,
            title: 'Practice of Speech',
            highlight: 'Pause one beat before replying',
            detail: 'A calm, unhurried voice softens friction and keeps every conversation warm.',
          },
          {
            id: 'mind' as const,
            title: 'Practice of Mind',
            highlight: 'Let passing worries drift like clouds',
            detail: 'Simply noticing a worry without fighting it restores clear inner space.',
          },
          {
            id: 'action' as const,
            title: 'Practice of Action',
            highlight: 'Bring quiet care to one small tidy act',
            detail: 'Straightening your desk or shoes mindfully steadies the rhythm of your whole day.',
          },
        ];

  return {
    lang,
    mindZones,
    timeSlots,
    goldenTimeLabel: `${timeSlots[goldenIdx].label} (${timeSlots[goldenIdx].timeRange})`,
    connectionGuide,
    practicePoints,
    templeBonus: {
      templeFood: pick(TEMPLE_FOODS[lang], rand),
      teaRecommendation: pick(TEMPLE_TEAS[lang], rand),
      zenMotto: pick(ZEN_MOTTOS[lang], rand),
    },
  };
}
