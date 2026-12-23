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
  createPRNG,
  makeHash,
  MindArchetype,
  THREE_POISONS_BANK,
} from './buddhistData';
import { I18N_SCRIPTURE_BANK, KO_SCRIPTURE_BANK } from './scriptureBank';
import {
  AURA_TITLES_KO,
  AUSPICIOUS_TIMES_12,
  BUDDHIST_ITEMS_36,
  CategoryComboBank,
  DHARMA_CATEGORY_BANKS_KO,
  DHARMA_CATEGORY_I18N,
  DIRECTIONS_12,
  ELEMENT_DHARMA_NOTES_KO,
  MERIT_MISSIONS_LARGE,
  PRAYER_COMBO_I18N,
  PRAYER_COMBO_KO,
  SAJU_HARMONY_DHARMA_KO,
  SAMJEONG_DHARMA_NOTES_KO,
  TALISMAN_PHRASES_LARGE,
  TALISMAN_SUBS,
  TEMPLE_COLORS_30,
  THREE_POISONS_COMBO_KO,
} from './dharmaKnowledgeBank';
import { pickAvoidingRecent } from './historyGuard';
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
  harmonyType: string,
  rand: () => number
): MindArchetype {
  if (scanMode === 'no-scan') {
    if (harmonyType === '충돌주의') return rand() < 0.55 ? 'tense' : 'serene';
    if (harmonyType === '대길합') return rand() < 0.65 ? 'radiant' : 'clear';
    const pool: MindArchetype[] = ['serene', 'radiant', 'clear'];
    return pick(pool, rand);
  }
  if (metrics.tensionScore >= 46) return 'tense';
  if (metrics.expression === '살짝 피곤하거나 굳은 표정' || metrics.vitalityScore < 58) {
    return 'tired';
  }
  if (metrics.smileScore >= 64) return 'radiant';
  if (metrics.vitalityScore >= 78) return 'clear';
  return 'serene';
}

function selectThreePoison(
  metrics: FaceMetrics,
  archetype: MindArchetype,
  harmonyType: string,
  rand: () => number
): ThreePoisonId {
  if (archetype === 'tense' || metrics.tensionScore >= 46 || harmonyType === '충돌주의') {
    return rand() < 0.72 ? 'anger' : 'delusion';
  }
  if (archetype === 'tired') return rand() < 0.7 ? 'delusion' : 'greed';
  const r = rand();
  if (r < 0.36) return 'greed';
  if (r < 0.68) return 'anger';
  return 'delusion';
}

function composeKoCategory(
  bank: CategoryComboBank,
  score: number,
  rand: () => number
): { summary: string; detail: string } {
  const summary = pick(score >= 85 ? bank.summariesHigh : bank.summariesNormal, rand);
  const opening = pick(bank.openings, rand);
  const sajuNote = pick(bank.sajuNotes, rand);
  const situation = pick(bank.situations, rand);
  const advice = pick(bank.advices, rand);
  return {
    summary,
    detail: `${opening} ${sajuNote} ${situation} ${advice}`,
  };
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
  const birthElem = ELEMENT_NAME_I18N[lang][birthInfo.dayElement];

  const facePart =
    scanMode === 'no-scan'
      ? `[Mode] No-scan daily Buddhist Dharma reflection based on Saju harmony (${birthInfo.relationWithToday.sipshin}, ${birthInfo.relationWithToday.harmonyLabel}) and lunar rhythm (${lunar.lunarText}).`
      : `[Scanned Facial Aura]
- Expression: ${EXPRESSION_I18N[lang][metrics.expression]} (Smile ${metrics.smileScore}%, Tension ${metrics.tensionScore}%, Clarity/Vitality ${metrics.vitalityScore}%)
- Face shape: ${FACE_SHAPE_I18N[lang][metrics.faceShape]} / Samjeong dominant: ${metrics.samjeong.dominant}`;

  return `You are a gentle, wise Korean Zen master well-versed in both Buddhist scriptures and Eastern Five-Element Saju harmony.
Write EVERY text field strictly in ${GEMINI_LANG_INSTRUCTION[lang]}.
Rules:
1. NEVER use fearful omens, harsh fatalism, or appearance criticism. Reframe tension/fatigue compassionately toward breath and self-care.
2. Weave the user's real Saju harmony and lunar rhythm naturally into Buddhist wisdom without heavy obscure Hanja jargon.

[Practitioner]
- Name: ${name} (${gender}, ${birthInfo.zodiac}, Innate Element: ${birthElem}, Birth Pillar: ${birthInfo.dayGanji})
- Today: ${myeongri.dateText} / ${lunar.lunarText} (Today Pillar: ${myeongri.dayGanji}, Element: ${elem})
- Saju Harmony with Today: ${birthInfo.relationWithToday.sipshin} — ${birthInfo.relationWithToday.harmonyLabel}
${facePart}`;
}

export function generateLocalDharma(
  user: UserProfile,
  metrics: FaceMetrics,
  myeongri: MyeongriDay,
  scanMode: 'camera' | 'photo' | 'no-scan' = 'camera',
  lang: LanguageCode = 'ko',
  recordHistory = true
): DharmaResultData {
  const today = new Date();
  const birthInfo = getUserBirthInfo(user.birthDate, today, lang);
  const lunar = getLunarDayInfo(today, lang);
  const name = user.name.trim() || (lang === 'ko' ? '도반' : 'Friend');
  const genderLabel = localizeGender(user.gender, lang);

  // 날짜 + 사용자 사주 + 표정/스캔 타임스탬프 분 단위까지 결합해 재스캔 시에도 생동감 있게 분기
  const scanEntropy =
    scanMode === 'no-scan'
      ? `noscan-${metrics.capturedAt.slice(0, 16)}`
      : `${metrics.expression}|${Math.round(metrics.smileScore / 5)}|${Math.round(metrics.tensionScore / 5)}|${Math.round(metrics.vitalityScore / 5)}|${metrics.samjeong.dominant}|${metrics.capturedAt.slice(0, 16)}`;

  const seedKey = `${myeongri.isoDate}|${user.name.trim()}|${user.birthDate}|${user.gender}|${birthInfo.dayGanji}|${scanEntropy}`;
  const baseSeed = makeHash(seedKey);

  const randCore = makeSaltedStream(baseSeed, 'core');
  const randScripture = makeSaltedStream(baseSeed, 'scripture');
  const randCatConn = makeSaltedStream(baseSeed, 'cat-conn');
  const randCatWork = makeSaltedStream(baseSeed, 'cat-work');
  const randCatMind = makeSaltedStream(baseSeed, 'cat-mind');
  const randPoison = makeSaltedStream(baseSeed, 'poison');
  const randLucky = makeSaltedStream(baseSeed, 'lucky');
  const randMerit = makeSaltedStream(baseSeed, 'merit');
  const randPrayer = makeSaltedStream(baseSeed, 'prayer');

  const harmonyType = birthInfo.relationWithToday.harmonyType;
  const archetype = classifyMindArchetype(metrics, scanMode, harmonyType, randCore);

  // 아우라 타이틀 & 헤드라인 (중복 회피 적용)
  let auraTitle: string;
  let headline: string;
  let primaryLabel: string;
  let secondaryLabel: string;

  if (lang === 'ko') {
    const koAura = AURA_TITLES_KO[archetype];
    auraTitle = pick(koAura.titles, randCore);
    const hlIdx = pickAvoidingRecent('headlines', koAura.headlines.length, randCore, recordHistory);
    headline = koAura.headlines[hlIdx];
    primaryLabel = koAura.primaryLabel;
    secondaryLabel = koAura.secondaryLabel;
  } else {
    const meta = AURA_BY_ARCHETYPE[lang][archetype];
    auraTitle = meta.auraTitle;
    headline = pick(meta.headlines, randCore);
    primaryLabel = meta.primaryLabel;
    secondaryLabel = meta.secondaryLabel;
  }

  // 실제 사주 합충 보너스 + 표정 기반 마음 맑기 점수 (68~98)
  const harmonyBonus =
    harmonyType === '대길합'
      ? 6
      : harmonyType === '상생'
      ? 4
      : harmonyType === '원만평탄'
      ? 2
      : harmonyType === '상극조율'
      ? 0
      : -2;

  const rawClarity =
    scanMode === 'no-scan'
      ? 80 + harmonyBonus + Math.floor(randCore() * 12)
      : Math.round(
          64 +
            harmonyBonus +
            metrics.smileScore * 0.15 +
            metrics.vitalityScore * 0.14 +
            metrics.symmetryScore * 0.1 -
            metrics.tensionScore * 0.13
        );
  const clarityScore = clamp(rawClarity, 68, 98);

  const primaryPct =
    archetype === 'tense'
      ? clamp(58 + Math.round((100 - metrics.tensionScore) * 0.25), 55, 76)
      : archetype === 'tired'
      ? clamp(62 + Math.round(metrics.vitalityScore * 0.18), 58, 78)
      : clamp(70 + Math.round((metrics.smileScore + metrics.symmetryScore) * 0.12), 68, 90);
  const secondaryPct = 100 - primaryPct;

  // 108 법구 뱅크에서 최근 본 법구 자동 회피 선정
  const scripturePool =
    lang === 'ko' ? KO_SCRIPTURE_BANK[archetype] : I18N_SCRIPTURE_BANK[lang][archetype];
  const scriptureIdx = pickAvoidingRecent(
    'scriptures',
    scripturePool.length,
    randScripture,
    recordHistory
  );
  const scripture = scripturePool[scriptureIdx];

  // 사주 요약 정보
  const elemName = ELEMENT_NAME_I18N[lang][myeongri.element];
  const birthElemName = ELEMENT_NAME_I18N[lang][birthInfo.dayElement];
  const supportElemName = ELEMENT_NAME_I18N[lang][birthInfo.supportElement];
  const exprLabel = EXPRESSION_I18N[lang][metrics.expression];

  const sajuSummary = {
    birthDayGanji: birthInfo.dayGanji,
    birthElementLabel: birthElemName,
    supportElementLabel: supportElemName,
    sipshinName: birthInfo.relationWithToday.sipshin,
    harmonyLabel: birthInfo.relationWithToday.harmonyLabel,
  };

  // 안색 + 실제 사주 팔자(오행·십신·합충·삼정) 융합 4층 총평 생성
  let auraReading = '';
  let overallReading = '';
  let auraHighlights: string[] = [];

  if (lang === 'ko') {
    const harmonyNote = pick(SAJU_HARMONY_DHARMA_KO[harmonyType], randCore);
    const elementNote = pick(ELEMENT_DHARMA_NOTES_KO[birthInfo.dayElement], randCore);
    const samjeongNote = pick(SAMJEONG_DHARMA_NOTES_KO[metrics.samjeong.dominant], randCore);

    if (scanMode === 'no-scan') {
      auraReading = `${lunar.lunarText}의 맑은 흐름 속에 ${name}님의 타고난 ${birthElemName} 기운(${birthInfo.dayGanji})이 오늘의 ${myeongri.dayGanji}과 만나 ‘${auraTitle}’을 피워내고 있습니다. ${elementNote}`;
      auraHighlights = [
        `사주 조화 · ${birthInfo.relationWithToday.harmonyLabel} (${birthInfo.relationWithToday.sipshin})`,
        `타고난 기운 · ${birthElemName} × 오늘 ${elemName} (도움 기운: ${supportElemName})`,
        `내면의 상태 · ${primaryLabel} ${primaryPct}%, ${secondaryLabel} ${secondaryPct}%`,
      ];
      overallReading = `${harmonyNote} ${birthInfo.relationWithToday.sipshinDesc} ${name}님, 오늘은 마음을 서두르지 않고 ${primaryLabel}(${primaryPct}%)의 고요한 중심을 지킬수록 귀한 선연과 맑은 지혜가 자연스레 스며듭니다.`;
    } else if (archetype === 'tense') {
      auraReading = `지금 비친 ${name}님의 얼굴에서는 ‘${exprLabel}’과 함께 미간에 약간의 긴장(긴장도 ${metrics.tensionScore}%)이 살짝 읽힙니다. ${samjeongNote} ${elementNote}`;
      auraHighlights = [
        `안색 살핌 · ${auraTitle} (미소 ${metrics.smileScore}% · 긴장 ${metrics.tensionScore}%)`,
        `사주 인연 · ${birthInfo.relationWithToday.harmonyLabel} (${birthInfo.relationWithToday.sipshin})`,
        `내면의 상태 · ${primaryLabel} ${primaryPct}%, ${secondaryLabel} ${secondaryPct}%`,
      ];
      overallReading = `${harmonyNote} 지금 미간에 담긴 긴장은 ${name}님이 그만큼 성실히 책임을 다하고 계시다는 뜻입니다. 부처님께서는 거친 물결도 잠시 멈추어 바라보면 저절로 잔잔해진다고 하셨으니, 오늘 1분 싱잉볼 호흡으로 어깨 힘을 풀며 하루를 열어 보세요.`;
    } else if (archetype === 'tired') {
      auraReading = `${name}님의 안색에 잔잔한 차분함과 함께 약간의 피로가 스며 있습니다. 기운의 부족함이 아니라 잠시 쉬어가라는 몸의 다정한 신호입니다. ${samjeongNote} ${elementNote}`;
      auraHighlights = [
        `안색 살핌 · ${auraTitle} (눈빛 맑기 ${metrics.vitalityScore}점)`,
        `사주 인연 · ${birthInfo.relationWithToday.harmonyLabel} (${birthInfo.relationWithToday.sipshin})`,
        `내면의 상태 · ${primaryLabel} ${primaryPct}%, ${secondaryLabel} ${secondaryPct}%`,
      ];
      overallReading = `${harmonyNote} ${name}님, 오늘은 무언가를 더 채우려 애쓰기보다 보리수 그늘 아래 지친 나를 잠시 쉬게 해 주는 날입니다. 할 일을 한 가지만 덜어내고 따뜻한 차 한 잔과 함께 숨 고르면 내일 아침 한층 맑은 연꽃 기운으로 깨어나실 수 있습니다.`;
    } else if (archetype === 'radiant') {
      auraReading = `오늘 ${name}님의 표정에는 ‘${exprLabel}’(미소 ${metrics.smileScore}%)이 환하게 피어나고 있습니다. ${samjeongNote} ${elementNote}`;
      auraHighlights = [
        `안색 살핌 · ${auraTitle} (미소 ${metrics.smileScore}% · 맑기 ${metrics.vitalityScore}점)`,
        `사주 인연 · ${birthInfo.relationWithToday.harmonyLabel} (${birthInfo.relationWithToday.sipshin})`,
        `내면의 상태 · ${primaryLabel} ${primaryPct}%, ${secondaryLabel} ${secondaryPct}%`,
      ];
      overallReading = `${harmonyNote} ${birthInfo.relationWithToday.sipshinDesc} ${name}님의 얼굴에 깃든 맑은 연꽃 미소가 만나는 인연마다 따뜻한 자비의 빛이 되어 몇 배의 복덕으로 돌아오는 복된 하루입니다.`;
    } else {
      auraReading = `${name}님의 안색이 산사의 새벽처럼 차분하고 또렷합니다(눈빛 맑기 ${metrics.vitalityScore}점 · 좌우 조화 ${metrics.symmetryScore}점). ${samjeongNote} ${elementNote}`;
      auraHighlights = [
        `안색 살핌 · ${auraTitle} (${exprLabel})`,
        `사주 인연 · ${birthInfo.relationWithToday.harmonyLabel} (${birthInfo.relationWithToday.sipshin})`,
        `내면의 상태 · ${primaryLabel} ${primaryPct}%, ${secondaryLabel} ${secondaryPct}%`,
      ];
      overallReading = `${harmonyNote} ${birthInfo.relationWithToday.sipshinDesc} ${name}님의 마음 거울에 ${primaryLabel}(${primaryPct}%)이 고요히 자리 잡은 오늘, 욕심은 한 뼘 내려놓고 지금 눈앞의 일에 담백하게 정성을 기울여 보세요.`;
    }
  } else if (lang === 'en') {
    auraReading =
      scanMode === 'no-scan'
        ? `Under today’s ${lunar.lunarText} rhythm, your innate ${birthElemName} energy meets today’s ${elemName} flow in “${birthInfo.relationWithToday.harmonyLabel}.” ${birthInfo.relationWithToday.sipshinDesc}`
        : `Your expression shows “${exprLabel}” (Warmth ${metrics.smileScore}%, Clarity ${metrics.vitalityScore}%). Paired with your innate ${birthElemName} rhythm (${birthInfo.relationWithToday.sipshin}), today’s mirror gently invites mindful balance.`;
    auraHighlights = [
      `Aura · ${auraTitle}`,
      `Saju Harmony · ${birthInfo.relationWithToday.harmonyLabel} (${birthInfo.relationWithToday.sipshin})`,
      `Inner Balance · ${primaryLabel} ${primaryPct}% · ${secondaryLabel} ${secondaryPct}%`,
    ];
    overallReading = `${name}, today’s ${birthInfo.relationWithToday.harmonyLabel.toLowerCase()} blends with ${primaryLabel.toLowerCase()} (${primaryPct}%) in your mirror. ${birthInfo.relationWithToday.sipshinDesc} Move without hurry and let one calm breath guide each choice.`;
  } else if (lang === 'es') {
    auraReading = `Tu espejo mental refleja “${auraTitle}” junto a la armonía de hoy (${birthInfo.relationWithToday.harmonyLabel} · ${birthInfo.relationWithToday.sipshin}).`;
    auraHighlights = [`Aura · ${auraTitle}`, `Armonía · ${birthInfo.relationWithToday.harmonyLabel}`, `Clima · ${primaryLabel} ${primaryPct}%`];
    overallReading = `${name}, ${birthInfo.relationWithToday.sipshinDesc} Respira con calma y camina hoy con el corazón sereno.`;
  } else if (lang === 'fr') {
    auraReading = `Votre miroir intérieur reflète « ${auraTitle} » en harmonie avec le cycle du jour (${birthInfo.relationWithToday.harmonyLabel} · ${birthInfo.relationWithToday.sipshin}).`;
    auraHighlights = [`Aura · ${auraTitle}`, `Harmonie · ${birthInfo.relationWithToday.harmonyLabel}`, `Météo · ${primaryLabel} ${primaryPct}%`];
    overallReading = `${name}, ${birthInfo.relationWithToday.sipshinDesc} Avancez aujourd’hui avec douceur et lucidité.`;
  } else {
    auraReading = `Ваше зеркало ума отражает «${auraTitle}» в гармонии с ритмом дня (${birthInfo.relationWithToday.harmonyLabel} · ${birthInfo.relationWithToday.sipshin}).`;
    auraHighlights = [`Аура · ${auraTitle}`, `Гармония · ${birthInfo.relationWithToday.harmonyLabel}`, `Баланс · ${primaryLabel} ${primaryPct}%`];
    overallReading = `${name}, ${birthInfo.relationWithToday.sipshinDesc} Проведите этот день спокойно, ясно и с мягкой добротой.`;
  }

  // 3대 불교 일상 흐름 (4층 조합 엔진!)
  const connScore = clamp(
    Math.round(74 + harmonyBonus + metrics.smileScore * 0.14 + randCatConn() * 9),
    70,
    98
  );
  const workScore = clamp(
    Math.round(73 + harmonyBonus + metrics.vitalityScore * 0.14 + randCatWork() * 10),
    68,
    98
  );
  const mindScore = clamp(
    Math.round(75 + (100 - metrics.tensionScore) * 0.15 + randCatMind() * 8),
    69,
    98
  );

  let categories: DharmaCategory[];
  if (lang === 'ko') {
    const conn = composeKoCategory(DHARMA_CATEGORY_BANKS_KO.connection, connScore, randCatConn);
    const work = composeKoCategory(DHARMA_CATEGORY_BANKS_KO.workWealth, workScore, randCatWork);
    const mind = composeKoCategory(DHARMA_CATEGORY_BANKS_KO.mindBody, mindScore, randCatMind);
    categories = [
      { id: 'connection', title: DHARMA_CATEGORY_BANKS_KO.connection.title, score: connScore, ...conn },
      { id: 'workWealth', title: DHARMA_CATEGORY_BANKS_KO.workWealth.title, score: workScore, ...work },
      { id: 'mindBody', title: DHARMA_CATEGORY_BANKS_KO.mindBody.title, score: mindScore, ...mind },
    ];
  } else {
    const i18nBank = DHARMA_CATEGORY_I18N[lang];
    categories = [
      {
        id: 'connection',
        title: i18nBank.connection.title,
        score: connScore,
        summary: pick(i18nBank.connection.summaries, randCatConn),
        detail: `${pick(i18nBank.connection.openings, randCatConn)} ${pick(i18nBank.connection.advices, randCatConn)}`,
      },
      {
        id: 'workWealth',
        title: i18nBank.workWealth.title,
        score: workScore,
        summary: pick(i18nBank.workWealth.summaries, randCatWork),
        detail: `${pick(i18nBank.workWealth.openings, randCatWork)} ${pick(i18nBank.workWealth.advices, randCatWork)}`,
      },
      {
        id: 'mindBody',
        title: i18nBank.mindBody.title,
        score: mindScore,
        summary: pick(i18nBank.mindBody.summaries, randCatMind),
        detail: `${pick(i18nBank.mindBody.openings, randCatMind)} ${pick(i18nBank.mindBody.advices, randCatMind)}`,
      },
    ];
  }

  // 경계할 번뇌 (삼독심 다층 조합)
  const poisonId = selectThreePoison(metrics, archetype, harmonyType, randPoison);
  const poisonIntensity = clamp(
    Math.round(30 + metrics.tensionScore * 0.42 + (harmonyType === '충돌주의' ? 8 : 0) + randPoison() * 14),
    26,
    78
  );

  let threePoison;
  if (lang === 'ko') {
    const pBank = THREE_POISONS_COMBO_KO[poisonId];
    threePoison = {
      id: poisonId,
      name: pBank.name,
      subtitle: pBank.subtitle,
      intensity: poisonIntensity,
      advice: `${pick(pBank.openings, randPoison)} ${pick(pBank.insights, randPoison)}`,
      preventionTip: pick(pBank.tips, randPoison),
    };
  } else {
    const pTpl = THREE_POISONS_BANK[lang][poisonId];
    threePoison = {
      id: poisonId,
      name: pTpl.name,
      subtitle: pTpl.subtitle,
      intensity: poisonIntensity,
      advice: pick(pTpl.advices, randPoison),
      preventionTip: pick(pTpl.tips, randPoison),
    };
  }

  // 사주 용신 오행에 맞춘 사찰 오방색 선정 (60% 용신 오행 계열, 40% 전체 30종)
  const alignedColors = TEMPLE_COLORS_30.filter((c) => c.element === birthInfo.supportElement);
  const colorPool = randLucky() < 0.65 && alignedColors.length > 0 ? alignedColors : TEMPLE_COLORS_30;
  const colorEntry = pick(colorPool, randLucky);

  const talismanPool = TALISMAN_PHRASES_LARGE[lang];
  const talismanIdx = pickAvoidingRecent('talismans', talismanPool.length, randLucky, recordHistory);
  const talismanPhrase = talismanPool[talismanIdx];
  const talismanSub = pick(TALISMAN_SUBS[lang], randLucky);

  const lucky = {
    colorName: colorEntry.names[lang],
    colorHex: colorEntry.hex,
    obangsaekNote: colorEntry.note[lang],
    item: pick(BUDDHIST_ITEMS_36[lang], randLucky),
    direction: pick(DIRECTIONS_12[lang], randLucky),
    auspiciousTime: pick(AUSPICIOUS_TIMES_12[lang], randLucky),
    talismanPhrase,
    talismanSub,
  };

  // 작은 공덕 미션 (최근 중복 자동 회피)
  const missionPool = MERIT_MISSIONS_LARGE[lang];
  const missionIdx = pickAvoidingRecent('missions', missionPool.length, randMerit, recordHistory);
  const meritMission = missionPool[missionIdx];

  // 3층 조합 발원문 (384+ 조합)
  let prayerText: string;
  if (lang === 'ko') {
    prayerText = `${pick(PRAYER_COMBO_KO.openings, randPrayer)} ${pick(PRAYER_COMBO_KO.middles, randPrayer)} ${pick(PRAYER_COMBO_KO.closings, randPrayer)}`;
  } else {
    const pPool = PRAYER_COMBO_I18N[lang];
    const pIdx = pickAvoidingRecent('prayers', pPool.length, randPrayer, recordHistory);
    prayerText = pPool[pIdx];
  }

  const recommendMeditation =
    (scanMode !== 'no-scan' &&
      (metrics.tensionScore >= 44 || archetype === 'tense' || archetype === 'tired')) ||
    harmonyType === '충돌주의';

  return {
    user,
    zodiac: birthInfo.zodiac,
    age: birthInfo.age,
    saju: sajuSummary,
    auraTitle,
    headline,
    subtitle: `${name} (${genderLabel} · ${birthInfo.zodiac}) · ${myeongri.dateText}`,
    clarityScore,
    mindBalance: {
      primaryLabel,
      primaryPercent: primaryPct,
      secondaryLabel,
      secondaryPercent: secondaryPct,
    },
    overallReading,
    auraReading,
    auraHighlights,
    scripture,
    categories,
    threePoison,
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
  const fallback = generateLocalDharma(user, metrics, myeongri, scanMode, lang, true);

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
  "overallReading": "2-3 warm compassionate sentences weaving Saju harmony and mindfulness",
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
