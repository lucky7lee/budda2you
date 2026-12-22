import {
  AppSettings,
  DharmaCategory,
  DharmaResultData,
  FaceMetrics,
  LanguageCode,
  MyeongriDay,
  ThreePoisonId,
  UserProfile,
} from '../types/dharma';
import { getUserBirthInfo } from './myeongri';
import { getLunarDayInfo } from './lunarCalendar';
import {
  AURA_BY_ARCHETYPE,
  AUSPICIOUS_TIMES,
  BUDDHIST_ITEMS,
  CATEGORY_BANKS,
  createPRNG,
  DAILY_PRAYERS,
  DIRECTIONS_I18N,
  makeHash,
  MERIT_MISSIONS,
  MindArchetype,
  SCRIPTURE_POOL,
  TALISMAN_PHRASES,
  TEMPLE_COLORS,
  THREE_POISONS_BANK,
} from './buddhistData';
import {
  ELEMENT_NAME_I18N,
  EXPRESSION_I18N,
  FACE_SHAPE_I18N,
  GEMINI_LANG_INSTRUCTION,
  localizeGender,
} from './i18n';

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function makeSaltedStream(baseSeed: number, salt: string): () => number {
  const mixed = (baseSeed ^ Math.imul(makeHash(salt), 2654435761)) >>> 0;
  return createPRNG(mixed);
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

export function createNoScanMetrics(): FaceMetrics {
  return {
    smileScore: 72,
    vitalityScore: 80,
    symmetryScore: 86,
    wealthZoneScore: 80,
    charmScore: 78,
    tensionScore: 22,
    faceShape: '계란형',
    faceRatioWH: 0.78,
    jawToCheekRatio: 0.74,
    foreheadToCheekRatio: 0.82,
    samjeong: { upper: 33, middle: 34, lower: 33, dominant: '균형' },
    expression: '온화하고 편안한 미소',
    eyebrowShape: '부드러운 아치형 눈썹',
    eyeTilt: '안정되고 편안한 수평 눈매',
    eyeTiltDeg: 1.0,
    noseType: '균형 잡힌 단정한 코 (안정형)',
    capturedAt: new Date().toISOString(),
    isNoScan: true,
  };
}

function classifyMindArchetype(
  metrics: FaceMetrics,
  scanMode: 'camera' | 'photo' | 'no-scan',
  rand: () => number
): MindArchetype {
  if (scanMode === 'no-scan') {
    const pool: MindArchetype[] = ['serene', 'radiant', 'clear'];
    return pick(pool, rand);
  }
  if (metrics.tensionScore >= 48) return 'tense';
  if (metrics.expression === '살짝 피곤하거나 굳은 표정' || metrics.vitalityScore < 58) {
    return 'tired';
  }
  if (metrics.smileScore >= 65) return 'radiant';
  if (metrics.vitalityScore >= 78) return 'clear';
  return 'serene';
}

function selectThreePoison(
  metrics: FaceMetrics,
  archetype: MindArchetype,
  rand: () => number
): ThreePoisonId {
  if (archetype === 'tense' || metrics.tensionScore >= 46) return 'anger';
  if (archetype === 'tired') return 'delusion';
  const r = rand();
  if (r < 0.36) return 'greed';
  if (r < 0.68) return 'anger';
  return 'delusion';
}

export function buildDharmaPrompt(
  user: UserProfile,
  metrics: FaceMetrics,
  myeongri: MyeongriDay,
  scanMode: 'camera' | 'photo' | 'no-scan',
  lang: LanguageCode = 'ko'
): string {
  const birthInfo = getUserBirthInfo(user.birthDate, new Date(), lang);
  const lunar = getLunarDayInfo(new Date(), lang);
  const name = user.name.trim() || (lang === 'ko' ? '도반' : 'Friend');
  const gender = localizeGender(user.gender, lang);
  const elem = ELEMENT_NAME_I18N[lang][myeongri.element];

  const facePart =
    scanMode === 'no-scan'
      ? `[Mode] No-scan daily Buddhist Dharma reflection based on lunar rhythm (${lunar.lunarText}).`
      : `[Scanned Facial Aura]
- Expression: ${EXPRESSION_I18N[lang][metrics.expression]} (Smile ${metrics.smileScore}%, Tension ${metrics.tensionScore}%, Clarity/Vitality ${metrics.vitalityScore}%)
- Face shape: ${FACE_SHAPE_I18N[lang][metrics.faceShape]}`;

  return `You are a gentle, wise Korean Zen master offering daily Buddhist mindfulness guidance ("Mirror of Mind").
Write EVERY text field strictly in ${GEMINI_LANG_INSTRUCTION[lang]}.
Rules:
1. NEVER use fearful omens, harsh fatalism, or appearance criticism. Reframe tension/fatigue compassionately toward breath and self-care.
2. Avoid heavy obscure Hanja jargon; explain Buddhist ideas in warm, modern everyday words accessible to 20s–60s users.

[Practitioner]
- Name: ${name} (${gender}, ${birthInfo.zodiac})
- Today: ${myeongri.dateText} / ${lunar.lunarText} (${elem})
${facePart}`;
}

export function generateLocalDharma(
  user: UserProfile,
  metrics: FaceMetrics,
  myeongri: MyeongriDay,
  scanMode: 'camera' | 'photo' | 'no-scan' = 'camera',
  lang: LanguageCode = 'ko'
): DharmaResultData {
  const today = new Date();
  const birthInfo = getUserBirthInfo(user.birthDate, today, lang);
  const lunar = getLunarDayInfo(today, lang);
  const name = user.name.trim() || (lang === 'ko' ? '도반' : 'Friend');
  const genderLabel = localizeGender(user.gender, lang);

  const seedKey = `${myeongri.isoDate}|${user.name.trim()}|${user.birthDate}|${user.gender}|${
    scanMode === 'no-scan' ? 'noscan' : `${metrics.expression}|${Math.round(metrics.smileScore / 10)}|${Math.round(metrics.tensionScore / 10)}`
  }`;
  const baseSeed = makeHash(seedKey);

  const randCore = makeSaltedStream(baseSeed, 'core');
  const randScripture = makeSaltedStream(baseSeed, 'scripture');
  const randCat = makeSaltedStream(baseSeed, 'categories');
  const randPoison = makeSaltedStream(baseSeed, 'poison');
  const randLucky = makeSaltedStream(baseSeed, 'lucky');
  const randMerit = makeSaltedStream(baseSeed, 'merit');

  const archetype = classifyMindArchetype(metrics, scanMode, randCore);
  const auraMeta = AURA_BY_ARCHETYPE[lang][archetype];
  const headline = pick(auraMeta.headlines, randCore);

  // 마음 맑기 지수 (68 ~ 98, 언제나 희망적이고 격려하는 범위)
  const rawClarity =
    scanMode === 'no-scan'
      ? 78 + Math.floor(randCore() * 16)
      : Math.round(
          64 +
            metrics.smileScore * 0.16 +
            metrics.vitalityScore * 0.15 +
            metrics.symmetryScore * 0.1 -
            metrics.tensionScore * 0.14
        );
  const clarityScore = clamp(rawClarity, 66, 98);

  // 내면 상태 비율 (예: 평온함 75%, 조급함 25%)
  const primaryPct =
    archetype === 'tense'
      ? clamp(58 + Math.round((100 - metrics.tensionScore) * 0.25), 55, 76)
      : archetype === 'tired'
      ? clamp(62 + Math.round(metrics.vitalityScore * 0.18), 58, 78)
      : clamp(70 + Math.round((metrics.smileScore + metrics.symmetryScore) * 0.12), 68, 90);
  const secondaryPct = 100 - primaryPct;

  const scripturePool = SCRIPTURE_POOL[lang][archetype];
  const scripture = pick(scripturePool, randScripture);

  // 오늘의 안색·마음 기운 서술 (비판·흉조 없이 자비로운 현대적 해석)
  const elemName = ELEMENT_NAME_I18N[lang][myeongri.element];
  const exprLabel = EXPRESSION_I18N[lang][metrics.expression];
  let auraReading = '';
  let overallReading = '';
  let auraHighlights: string[] = [];

  if (lang === 'ko') {
    if (scanMode === 'no-scan') {
      auraReading = `${lunar.lunarText}의 맑은 흐름 속에 ${name}님의 마음 결은 ‘${auraMeta.auraTitle}’과 닮아 있습니다. 오늘은 ${myeongri.energySummary}`;
      auraHighlights = [
        `오늘의 음력 · ${lunar.lunarText}${lunar.specialDayName ? ` (${lunar.specialDayName})` : ''}`,
        `오늘의 기운 · ${myeongri.dayGanji} (${elemName}의 흐름)`,
        `내면의 상태 · ${auraMeta.primaryLabel} ${primaryPct}%, ${auraMeta.secondaryLabel} ${secondaryPct}%`,
      ];
      overallReading = `${name}님, 오늘은 마음을 서두르지 않고 고요히 비추어 보기 좋은 날입니다. ${auraMeta.primaryLabel}이 ${primaryPct}%로 중심을 잡아주니, 바쁜 일상 속에서도 잠시 숨을 고르면 좋은 인연과 맑은 지혜가 자연스레 스며듭니다.`;
    } else if (archetype === 'tense') {
      auraReading = `지금 비친 ${name}님의 얼굴에서는 ‘${exprLabel}’과 함께 미간에 약간의 피로와 긴장(긴장도 ${metrics.tensionScore}%)이 살짝 읽힙니다. 그만큼 책임을 다하며 애쓰고 계시다는 뜻이니, 오늘은 잠시 멈춰 호흡을 가다듬으면 한결 맑아집니다.`;
      auraHighlights = [
        `오늘의 안색 · ${auraMeta.auraTitle} (미소 ${metrics.smileScore}%)`,
        `미간·긴장 살핌 · 잠시 눈을 감고 어깨 힘을 내려놓으면 좋은 상태`,
        `내면의 상태 · ${auraMeta.primaryLabel} ${primaryPct}%, ${auraMeta.secondaryLabel} ${secondaryPct}%`,
      ];
      overallReading = `${name}님의 마음 거울에는 성실함과 함께 작은 근심이 스쳐 지나가고 있습니다. 부처님께서는 거친 물결도 잠시 멈추어 바라보면 저절로 잔잔해진다고 하셨습니다. 오늘은 아래의 1분 싱잉볼 호흡으로 미간의 힘을 풀며 하루를 열어 보세요.`;
    } else if (archetype === 'tired') {
      auraReading = `${name}님의 안색에 잔잔한 차분함과 함께 약간의 피로가 묻어 있습니다. 외모나 기운의 부족함이 아니라, 그동안 마음을 많이 쓰느라 잠시 쉼이 필요하다는 다정한 신호입니다.`;
      auraHighlights = [
        `오늘의 안색 · ${auraMeta.auraTitle} (눈빛 맑기 ${metrics.vitalityScore}점)`,
        `마음 돌봄 · 따뜻한 차 한 잔과 짧은 휴식이 가장 큰 공덕`,
        `내면의 상태 · ${auraMeta.primaryLabel} ${primaryPct}%, ${auraMeta.secondaryLabel} ${secondaryPct}%`,
      ];
      overallReading = `${name}님, 오늘은 무언가를 더 채우려 애쓰기보다 지친 나를 보리수 그늘 아래 잠시 쉬게 해 주는 날입니다. 할 일을 한 가지만 덜어내고 편안히 숨 쉬면, 내일 아침 한층 맑은 연꽃 기운으로 깨어나실 수 있습니다.`;
    } else if (archetype === 'radiant') {
      auraReading = `오늘 ${name}님의 표정에는 ‘${exprLabel}’(미소 ${metrics.smileScore}%)이 환하게 피어나고 있습니다. 부드럽게 열린 입가와 맑은 눈빛이 만나는 사람들에게 편안한 자비의 온기를 전해 줍니다.`;
      auraHighlights = [
        `오늘의 안색 · ${auraMeta.auraTitle} (미소 ${metrics.smileScore}%)`,
        `눈빛·균형 · 눈빛 맑기 ${metrics.vitalityScore}점 · 좌우 조화 ${metrics.symmetryScore}점`,
        `내면의 상태 · ${auraMeta.primaryLabel} ${primaryPct}%, ${auraMeta.secondaryLabel} ${secondaryPct}%`,
      ];
      overallReading = `${name}님의 얼굴에 깃든 맑은 연꽃 기운이 오늘 하루를 환하게 비추고 있습니다. 마음이 넉넉하고 밝을 때 건네는 작은 인사와 배려는 몇 배의 복덕으로 돌아오니, 오늘 만나는 인연마다 따뜻한 미소를 선물해 보세요.`;
    } else {
      auraReading = `${name}님의 안색이 산사의 새벽처럼 차분하고 또렷합니다(눈빛 맑기 ${metrics.vitalityScore}점). 흔들리지 않는 고요한 표정 덕분에 어떤 일 앞에서도 중심을 지키기 좋은 상태입니다.`;
      auraHighlights = [
        `오늘의 안색 · ${auraMeta.auraTitle} (${exprLabel})`,
        `마음의 균형 · 좌우 조화 ${metrics.symmetryScore}점 · 긴장도 ${metrics.tensionScore}%`,
        `내면의 상태 · ${auraMeta.primaryLabel} ${primaryPct}%, ${auraMeta.secondaryLabel} ${secondaryPct}%`,
      ];
      overallReading = `${name}님의 마음 거울이 잔잔한 연못처럼 맑게 비치고 있습니다. ${auraMeta.primaryLabel}이 ${primaryPct}%로 고요히 자리 잡은 오늘, 욕심은 한 뼘 내려놓고 지금 눈앞의 일에 담백하게 정성을 기울여 보세요.`;
    }
  } else if (lang === 'en') {
    auraReading =
      scanMode === 'no-scan'
        ? `Under today’s ${lunar.lunarText} rhythm, your heart reflects “${auraMeta.auraTitle}.” ${myeongri.energySummary}`
        : `Your expression shows “${exprLabel}” (Warmth ${metrics.smileScore}%, Clarity ${metrics.vitalityScore}%). Rather than judging appearances, today’s mirror gently invites you to notice your breath and ease.`;
    auraHighlights = [
      `Aura · ${auraMeta.auraTitle}`,
      `Inner Balance · ${auraMeta.primaryLabel} ${primaryPct}% · ${auraMeta.secondaryLabel} ${secondaryPct}%`,
      `Lunar Rhythm · ${lunar.lunarText}`,
    ];
    overallReading = `${name}, today’s mirror reflects ${auraMeta.primaryLabel.toLowerCase()} (${primaryPct}%) guiding your day. Move without hurry, soften your brow, and let one mindful breath anchor each moment.`;
  } else if (lang === 'es') {
    auraReading = `Tu espejo mental refleja hoy “${auraMeta.auraTitle}” (${auraMeta.primaryLabel} ${primaryPct}%, ${auraMeta.secondaryLabel} ${secondaryPct}%).`;
    auraHighlights = [`Aura · ${auraMeta.auraTitle}`, `Clima · ${auraMeta.primaryLabel} ${primaryPct}%`, `Calendario · ${lunar.lunarText}`];
    overallReading = `${name}, hoy es un buen día para respirar con calma y caminar con el corazón sereno.`;
  } else if (lang === 'fr') {
    auraReading = `Votre miroir intérieur reflète « ${auraMeta.auraTitle} » (${auraMeta.primaryLabel} ${primaryPct} %, ${auraMeta.secondaryLabel} ${secondaryPct} %).`;
    auraHighlights = [`Aura · ${auraMeta.auraTitle}`, `Météo · ${auraMeta.primaryLabel} ${primaryPct}%`, `Cycle · ${lunar.lunarText}`];
    overallReading = `${name}, avancez aujourd’hui avec douceur et laissez une respiration calme guider vos choix.`;
  } else {
    auraReading = `Ваше зеркало ума отражает «${auraMeta.auraTitle}» (${auraMeta.primaryLabel} ${primaryPct}%, ${auraMeta.secondaryLabel} ${secondaryPct}%).`;
    auraHighlights = [`Аура · ${auraMeta.auraTitle}`, `Баланс · ${auraMeta.primaryLabel} ${primaryPct}%`, `Календарь · ${lunar.lunarText}`];
    overallReading = `${name}, сегодня прекрасный день для спокойного дыхания, ясности и мягкой доброты.`;
  }

  // 3대 불교 일상 흐름 (인연운, 재물·일운, 마음·건강운)
  const catBank = CATEGORY_BANKS[lang];
  const connScore = clamp(Math.round(74 + metrics.smileScore * 0.16 + randCat() * 10), 70, 98);
  const workScore = clamp(Math.round(72 + metrics.vitalityScore * 0.15 + randCat() * 12), 68, 97);
  const mindScore = clamp(Math.round(76 + (100 - metrics.tensionScore) * 0.15 + randCat() * 8), 68, 98);

  const categories: DharmaCategory[] = [
    {
      id: 'connection',
      title: catBank.connection.title,
      score: connScore,
      summary: pick(
        connScore >= 85 ? catBank.connection.summariesHigh : catBank.connection.summariesNormal,
        randCat
      ),
      detail: pick(catBank.connection.details, randCat),
    },
    {
      id: 'workWealth',
      title: catBank.workWealth.title,
      score: workScore,
      summary: pick(
        workScore >= 85 ? catBank.workWealth.summariesHigh : catBank.workWealth.summariesNormal,
        randCat
      ),
      detail: pick(catBank.workWealth.details, randCat),
    },
    {
      id: 'mindBody',
      title: catBank.mindBody.title,
      score: mindScore,
      summary: pick(
        mindScore >= 85 ? catBank.mindBody.summariesHigh : catBank.mindBody.summariesNormal,
        randCat
      ),
      detail: pick(catBank.mindBody.details, randCat),
    },
  ];

  // 경계할 번뇌 (삼독심)
  const poisonId = selectThreePoison(metrics, archetype, randPoison);
  const poisonTpl = THREE_POISONS_BANK[lang][poisonId];
  const poisonIntensity = clamp(
    Math.round(32 + metrics.tensionScore * 0.45 + randPoison() * 16),
    28,
    78
  );

  // 불교 감성 행운 요소 + 수호 문구
  const colorEntry = pick(TEMPLE_COLORS, randLucky);
  const talisman = pick(TALISMAN_PHRASES[lang], randLucky);
  const lucky = {
    colorName: colorEntry.names[lang],
    colorHex: colorEntry.hex,
    obangsaekNote: colorEntry.note[lang],
    item: pick(BUDDHIST_ITEMS[lang], randLucky),
    direction: pick(DIRECTIONS_I18N[lang], randLucky),
    auspiciousTime: pick(AUSPICIOUS_TIMES[lang], randLucky),
    talismanPhrase: talisman.phrase,
    talismanSub: talisman.sub,
  };

  const meritMission = pick(MERIT_MISSIONS[lang], randMerit);
  const prayerText = pick(DAILY_PRAYERS[lang], randMerit);
  const recommendMeditation =
    scanMode !== 'no-scan' && (metrics.tensionScore >= 44 || archetype === 'tense' || archetype === 'tired');

  return {
    user,
    zodiac: birthInfo.zodiac,
    age: birthInfo.age,
    auraTitle: auraMeta.auraTitle,
    headline,
    subtitle: `${name} (${genderLabel} · ${birthInfo.zodiac}) · ${myeongri.dateText}`,
    clarityScore,
    mindBalance: {
      primaryLabel: auraMeta.primaryLabel,
      primaryPercent: primaryPct,
      secondaryLabel: auraMeta.secondaryLabel,
      secondaryPercent: secondaryPct,
    },
    overallReading,
    auraReading,
    auraHighlights,
    scripture,
    categories,
    threePoison: {
      id: poisonId,
      name: poisonTpl.name,
      subtitle: poisonTpl.subtitle,
      intensity: poisonIntensity,
      advice: pick(poisonTpl.advices, randPoison),
      preventionTip: pick(poisonTpl.tips, randPoison),
    },
    lucky,
    meritMission,
    prayerText,
    recommendMeditation,
    lunar,
    promptUsed: buildDharmaPrompt(user, metrics, myeongri, scanMode, lang),
    source: 'local-engine',
    myeongri,
    metrics,
    scanMode,
    lang,
  };
}

export async function generateDharma(
  user: UserProfile,
  metrics: FaceMetrics,
  myeongri: MyeongriDay,
  settings: AppSettings,
  scanMode: 'camera' | 'photo' | 'no-scan' = 'camera',
  lang: LanguageCode = 'ko'
): Promise<DharmaResultData> {
  const fallback = generateLocalDharma(user, metrics, myeongri, scanMode, lang);

  if (settings.engine === 'gemini' && settings.geminiApiKey.trim().length > 10) {
    try {
      const model = settings.geminiModel || 'gemini-2.5-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(settings.geminiApiKey.trim())}`;

      const jsonInstruction = `${fallback.promptUsed}

Respond ONLY in valid JSON matching this structure (in ${GEMINI_LANG_INSTRUCTION[lang]}, warm and gentle Buddhist tone, zero fearful predictions):
{
  "auraTitle": "Poetic Buddhist aura title",
  "headline": "One warm headline sentence",
  "overallReading": "2-3 warm compassionate sentences",
  "auraReading": "2 gentle sentences interpreting expression/tension without appearance judgment",
  "scripture": {
    "source": "Buddhist sutra name",
    "verse": "Short inspiring Buddhist scripture verse",
    "commentary": "Easy modern 1-2 line explanation",
    "hwadu": "One thoughtful daily contemplation question"
  },
  "meritMission": "One easy everyday kindness/mindfulness mission",
  "prayerText": "Short comforting 2-line aspiration prayer"
}`;

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: jsonInstruction }] }],
          generationConfig: {
            temperature: 0.85,
            responseMimeType: 'application/json',
          },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const cleaned = text.replace(/```json|```/g, '').trim();
          const parsed = JSON.parse(cleaned);
          if (parsed?.overallReading && parsed?.scripture?.verse) {
            return {
              ...fallback,
              auraTitle: String(parsed.auraTitle || fallback.auraTitle),
              headline: String(parsed.headline || fallback.headline),
              overallReading: String(parsed.overallReading),
              auraReading: String(parsed.auraReading || fallback.auraReading),
              scripture: {
                source: String(parsed.scripture.source || fallback.scripture.source),
                verse: String(parsed.scripture.verse || fallback.scripture.verse),
                commentary: String(parsed.scripture.commentary || fallback.scripture.commentary),
                hwadu: String(parsed.scripture.hwadu || fallback.scripture.hwadu),
              },
              meritMission: String(parsed.meritMission || fallback.meritMission),
              prayerText: String(parsed.prayerText || fallback.prayerText),
              source: 'gemini-api',
            };
          }
        }
      }
    } catch (err) {
      console.warn('Gemini API fallback to local Buddhist engine:', err);
    }
  }

  return fallback;
}
