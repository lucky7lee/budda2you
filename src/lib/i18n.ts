import {
  ExpressionType,
  FaceShapeType,
  FiveElement,
  GenderType,
  LanguageCode,
} from '../types/dharma';

export const LANG_STORAGE_KEY = 'budda2you_lang_v1';

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string }[] = [
  { code: 'ko', label: '한글' },
  { code: 'en', label: 'ENG' },
  { code: 'es', label: 'ESP' },
  { code: 'fr', label: 'FRA' },
  { code: 'ru', label: 'RUS' },
];

export function isValidLanguageCode(val: unknown): val is LanguageCode {
  return val === 'ko' || val === 'en' || val === 'es' || val === 'fr' || val === 'ru';
}

export function detectInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (isValidLanguageCode(saved)) {
      return saved;
    }
  } catch {
    // ignore
  }

  const rawLang =
    (typeof navigator !== 'undefined' &&
      ((navigator.languages && navigator.languages[0]) || navigator.language)) ||
    '';
  const primary = rawLang.toLowerCase().trim();

  if (primary.startsWith('ko')) return 'ko';
  if (primary.startsWith('es')) return 'es';
  if (primary.startsWith('fr')) return 'fr';
  if (primary.startsWith('ru')) return 'ru';
  return 'en';
}

export function saveLanguage(lang: LanguageCode): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore
  }
}

export type FrontalReasonCode =
  | 'not_found'
  | 'off_center'
  | 'too_far'
  | 'yaw'
  | 'roll'
  | 'pitch'
  | 'ok';

export interface UITranslations {
  appBrandName: string;
  appTagline: string;
  appTitle: string;
  appShortTitle: string;
  settingsAria: string;
  languageAria: string;

  // LandingView
  todayBadge: (dateText: string, lunarText: string) => string;
  heroSubLine1: string;
  heroSubLine2: string;
  nameLabel: string;
  namePlaceholder: string;
  genderLabel: string;
  genderAria: string;
  genderMale: string;
  genderFemale: string;
  birthDateLabel: string;
  yearPlaceholder: string;
  monthPlaceholder: string;
  dayPlaceholder: string;
  yearAria: string;
  monthAria: string;
  dayAria: string;
  formatYearOption: (y: number) => string;
  formatMonthOption: (m: number) => string;
  formatDayOption: (d: number) => string;
  valNameRequired: string;
  valBirthRequired: string;
  btnStartScan: string;
  btnUploadPhoto: string;
  btnAnalyzing: string;
  btnNoScan: string;
  privacyLine1: string;
  privacyLine2: string;
  practicePreviewBadge: (beads: number, streak: number) => string;

  // Photo errors
  errPhotoLoad: string;
  errPhotoNoFace: string;
  errPhotoAnalyze: string;

  // CameraScanner
  back: string;
  scanHeader: (name: string) => string;
  switchCameraAria: string;
  openingCamera: string;
  waitMoment: string;
  waitingFace: string;
  cameraUnsupported: string;
  cameraErrorTitle: string;
  cameraErrorFallback: string;
  takeOrPickPhoto: string;
  tryNoScanFromError: string;
  statusPreparing: string;
  statusScanning: string;
  statusLookFront: string;
  statusSearching: string;
  frontalLocked: string;
  secondsLeft: string;
  guideHold: (sec: number) => string;
  guideAlignCenter: string;
  frontalReasons: Record<FrontalReasonCode, string>;
  liveSmileLabel: string;
  liveVitalityLabel: string;

  // Generating screen
  generatingTitle: string;
  generatingDescNoScan: (name: string) => string;
  generatingDescScan: (name: string) => string;
  generatingDescLine2: string;

  // Result view
  formatUserName: (name: string) => string;
  modeTagNoScan: string;
  modeTagFace: string;
  badgeNoScanLabel: string;
  badgeFaceLabel: string;
  clarityScoreLabel: string;
  outOf100: string;
  todayAuraPrefix: string;
  innerStateLabel: string;
  overallReadingTitle: string;
  auraCardTitleScan: string;
  auraCardTitleNoScan: string;
  tagSmile: (score: number) => string;
  tagTension: (score: number) => string;
  tagFaceShape: (val: string) => string;
  tagDayPillar: (val: string) => string;
  tagElement: (val: string) => string;

  // Scripture & Hwadu
  scriptureSectionTitle: string;
  modernNoteLabel: string;
  hwaduLabel: string;

  // Categories & Three Poisons
  scoreUnit: (score: number) => string;
  threePoisonSectionTitle: string;
  threePoisonCautionLevel: string;
  threePoisonTipLabel: string;

  // Lucky & Talisman
  luckySectionTitle: string;
  luckyColorLabel: string;
  luckyItemLabel: string;
  luckyDirectionLabel: string;
  luckyTimeLabel: string;
  talismanSectionLabel: string;
  btnSaveTalisman: string;
  btnShareTalisman: string;
  copiedToast: string;
  savedToast: string;

  // Merit Mission
  meritSectionTitle: string;
  meritBtnComplete: string;
  meritBtnDone: string;
  meritBeadsStat: (beads: number) => string;
  meritStreakStat: (days: number) => string;
  lotusStageNames: string[];
  meritEncourage: string;

  // Lunar & Meditation
  lunarSectionTitle: string;
  lunarUpcomingPrefix: (name: string, dday: number, dateText: string) => string;
  meditationTitle: string;
  meditationRecommendBanner: string;
  meditationBtnBowl: string;
  meditationBtnMoktak: string;
  meditationBtnStart: string;
  meditationBtnStop: string;
  meditationDoneMsg: string;
  breathInhale: string;
  breathHold: string;
  breathExhale: string;
  prayerLabel: string;

  // Extra Dharma Section
  btnExtraDharma: string;
  btnExtraDharmaSub: string;
  extraHeaderTitle: string;
  extraHeaderSub: string;
  extraZoneTitleScan: string;
  extraZoneTitleNoScan: string;
  extraTimeTitle: string;
  extraGoldenTimePrefix: string;
  extraGoldenBadge: string;
  extraConnectionTitle: string;
  extraGoodZodiacLabel: string;
  extraDirectionLabel: string;
  extraConnectionTipLabel: string;
  extraPracticeTitle: string;
  extraTempleBonusTitle: string;
  extraTempleFoodLabel: string;
  extraTeaLabel: string;
  extraZenMottoLabel: string;

  // Bottom buttons
  btnGoHome: string;
  btnRescan: string;
  btnViewAgain: string;

  // Settings Modal
  settingsTitle: string;
  closeAria: string;
  localEngineTitle: string;
  localEngineDesc: string;
  geminiEngineTitle: string;
  geminiEngineDesc: string;
  geminiKeyLabel: string;
  geminiModelLabel: string;
  saveSettingsBtn: string;

  // 4-Tab Sanctuary Navigation & Dashboard
  tabHome: string;
  tabScan: string;
  tabPractice: string;
  tabCalendar: string;
  homeDailyVerseLabel: string;
  homeMalaTileTitle: string;
  homeLunarTileTitle: string;
  homeProfileTitle: string;
  homeProfileEdit: string;
  homeProfileDone: string;
  homeProfileUnset: string;
  homeStartSectionTitle: string;
  homeCameraCardSub: string;
  homeSoundBarTitle: string;

  // Practice Hub (108 Mala + Meditation)
  practiceHubTitle: string;
  practiceHubSub: string;
  malaRollBtn: string;
  malaTapHint: string;
  practiceGardenTitle: string;

  // Calendar Hub (Lunar Observances + Random Dharma Draw)
  calendarHubTitle: string;
  calendarHubSub: string;
  calendarTodayLabel: string;
  calendarUpcomingTitle: string;
  calendarDrawTitle: string;
  calendarDrawBtn: string;
  calendarDrawAgainBtn: string;
}

export const UI_TEXT: Record<LanguageCode, UITranslations> = {
  ko: {
    appBrandName: '데이붓다2U',
    appTagline: '오늘 부처님 말씀',
    appTitle: '데이붓다2U · 오늘 부처님 말씀',
    appShortTitle: '데이붓다2U',
    settingsAria: '설정 열기',
    languageAria: '언어 선택',

    todayBadge: (dateText, lunarText) => `${dateText} · ${lunarText}`,
    heroSubLine1: '내 마음의 거울을 비추는 일상 수행',
    heroSubLine2: '오늘의 안색에 딱 맞는 부처님 말씀과 한 줄 화두를 만나보세요',
    nameLabel: '이름 (법명)',
    namePlaceholder: '예: 김지혜 / 연화심',
    genderLabel: '성별',
    genderAria: '성별 선택',
    genderMale: '남성',
    genderFemale: '여성',
    birthDateLabel: '생년월일 (양력)',
    yearPlaceholder: '연도',
    monthPlaceholder: '월',
    dayPlaceholder: '일',
    yearAria: '출생 연도',
    monthAria: '출생 월',
    dayAria: '출생 일',
    formatYearOption: (y) => `${y}년`,
    formatMonthOption: (m) => `${m}월`,
    formatDayOption: (d) => `${d}일`,
    valNameRequired: '이름(또는 법명)을 입력해 주세요.',
    valBirthRequired: '생년월일(년·월·일)을 모두 선택해 주세요.',
    btnStartScan: '카메라로 마음 거울 스캔하기',
    btnUploadPhoto: '사진으로 스캔',
    btnAnalyzing: '안색 살피는 중...',
    btnNoScan: '스캔 없이 말씀 받기',
    privacyLine1: '모든 얼굴 스캔은 기기 안에서만 안전하게 분석됩니다.',
    privacyLine2: '얼굴 사진과 영상은 외부 서버로 전송되거나 저장되지 않습니다.',
    practicePreviewBadge: (beads, streak) => `누적 염주 ${beads}알 · 연속 수행 ${streak}일째`,

    errPhotoLoad: '사진을 불러오지 못했습니다. 다른 사진을 선택해 주세요.',
    errPhotoNoFace: '사진에서 얼굴을 찾지 못했습니다. 정면이 잘 보이는 사진을 올려주세요.',
    errPhotoAnalyze: '사진 분석 중 문제가 생겼습니다. 다시 시도해 주세요.',

    back: '돌아가기',
    scanHeader: (name) => `${name ? `${name}님의 ` : ''}마음 거울 비추기`,
    switchCameraAria: '카메라 전환',
    openingCamera: '카메라와 마음 거울을 준비하고 있습니다...',
    waitMoment: '잠시만 기다리며 호흡을 고르게 가다듬어 주세요',
    waitingFace: '화면 중앙에 얼굴을 비춰 주세요',
    cameraUnsupported: '이 브라우저는 카메라를 지원하지 않습니다. 사진 업로드나 스캔 없이 받기를 이용해 주세요.',
    cameraErrorTitle: '카메라를 열 수 없습니다',
    cameraErrorFallback: '카메라 권한이 거부되었거나 장치를 찾을 수 없습니다.',
    takeOrPickPhoto: '사진 촬영 / 앨범에서 선택',
    tryNoScanFromError: '스캔 없이 오늘의 말씀 받기',
    statusPreparing: '준비 중',
    statusScanning: '마음 기운 살피는 중',
    statusLookFront: '정면을 바라봐 주세요',
    statusSearching: '얼굴 찾는 중',
    frontalLocked: '정면 포착',
    secondsLeft: '초 남음',
    guideHold: (sec) => `편안히 숨 쉬며 ${sec}초만 그대로 바라봐 주세요`,
    guideAlignCenter: '원 안에 얼굴을 편안하게 맞춰 주세요',
    frontalReasons: {
      not_found: '얼굴을 찾는 중입니다...',
      off_center: '얼굴을 화면 중앙에 편안히 맞춰 주세요',
      too_far: '카메라에 조금 더 가까이 다가와 주세요',
      yaw: '고개를 정면으로 부드럽게 맞춰 주세요',
      roll: '고개를 수평으로 반듯하게 세워 주세요',
      pitch: '턱을 너무 들거나 숙이지 말고 정면을 봐 주세요',
      ok: '정면 포착 완료! 5초간 편안히 숨 쉬어 주세요',
    },
    liveSmileLabel: '미소 온화도',
    liveVitalityLabel: '눈빛 맑기',

    generatingTitle: '부처님 말씀을 정성껏 찾고 있습니다',
    generatingDescNoScan: (name) => `${name ? `${name}님의 ` : ''}오늘 음력 절기와 인연의 흐름을 살피고 있습니다.`,
    generatingDescScan: (name) => `${name ? `${name}님의 ` : ''}오늘 안색과 마음의 결을 고요히 읽고 있습니다.`,
    generatingDescLine2: '잠시 숨을 깊이 들이마시고 내쉬어 보세요...',

    formatUserName: (name) => `${name}님`,
    modeTagNoScan: '인연 말씀',
    modeTagFace: '안색 스캔',
    badgeNoScanLabel: '연화 마음',
    badgeFaceLabel: '오늘의 안색',
    clarityScoreLabel: '마음 맑기',
    outOf100: '100점 만점',
    todayAuraPrefix: '오늘의 기운',
    innerStateLabel: '내면의 마음 날씨',
    overallReadingTitle: '오늘 마음의 거울 풀이',
    auraCardTitleScan: '오늘의 안색 · 마음 기운 진단',
    auraCardTitleNoScan: '오늘의 인연 · 마음 기운 진단',
    tagSmile: (score) => `미소 ${score}%`,
    tagTension: (score) => `긴장도 ${score}%`,
    tagFaceShape: (val) => val,
    tagDayPillar: (val) => val,
    tagElement: (val) => `${val} 기운`,

    scriptureSectionTitle: '오늘의 부처님 말씀',
    modernNoteLabel: '현대어 한 줄 해설',
    hwaduLabel: '오늘의 한 줄 화두',

    scoreUnit: (score) => `${score}점`,
    threePoisonSectionTitle: '경계할 번뇌 · 삼독심',
    threePoisonCautionLevel: '주의 지수',
    threePoisonTipLabel: '마음 다스림 팁',

    luckySectionTitle: '불교 감성 행운 요소 & 디지털 부적',
    luckyColorLabel: '오늘의 사찰 색',
    luckyItemLabel: '행운의 불교 소품',
    luckyDirectionLabel: '길한 방위',
    luckyTimeLabel: '고요한 길시',
    talismanSectionLabel: '오늘의 수호 문구 (카드 저장 · 공유)',
    btnSaveTalisman: '부적 카드 이미지 저장',
    btnShareTalisman: '문구 복사 · 공유',
    copiedToast: '수호 문구가 복사되었습니다. 소중한 분께 전해 보세요.',
    savedToast: '수호 부적 카드 이미지가 저장되었습니다.',

    meritSectionTitle: '오늘의 작은 공덕(선업) 미션',
    meritBtnComplete: '오늘의 공덕 실천 완료 (염주 1알 굴리기)',
    meritBtnDone: '오늘의 공덕을 아름답게 회향했습니다',
    meritBeadsStat: (beads) => `염주 ${beads}알 / 108`,
    meritStreakStat: (days) => `연속 ${days}일째`,
    lotusStageNames: ['연꽃 씨앗', '맑은 새싹', '연꽃 봉오리', '피어나는 연꽃', '만개한 백련'],
    meritEncourage: '매일 작은 선업 하나가 모여 마음 연못에 맑은 연꽃을 피웁니다.',

    lunarSectionTitle: '오늘의 음력 · 불교 절기 & 1분 수행',
    lunarUpcomingPrefix: (name, dday, dateText) => `다가오는 재일: ${name} (D-${dday}, ${dateText})`,
    meditationTitle: '1분 호흡 · 싱잉볼 · 목탁 명상',
    meditationRecommendBanner: '미간에 약간의 피로와 긴장이 읽혀요. 1분만 싱잉볼 소리에 맞춰 호흡을 내려놓아 보세요.',
    meditationBtnBowl: '싱잉볼 1타',
    meditationBtnMoktak: '목탁 1타',
    meditationBtnStart: '1분 호흡 명상 시작',
    meditationBtnStop: '명상 멈추기',
    meditationDoneMsg: '1분 호흡 명상을 마쳤습니다. 한결 맑아진 마음으로 하루를 이어가세요.',
    breathInhale: '코로 천천히 들이마세요 (4초)',
    breathHold: '고요히 잠시 머무세요 (2초)',
    breathExhale: '어깨 힘을 풀고 길게 내쉬세요 (6초)',
    prayerLabel: '오늘의 짧은 발원문',

    btnExtraDharma: '더 깊은 수행 가이드 · 시간대별 흐름 보기',
    btnExtraDharmaSub: '부위별 마음 기운 · 시간대별 흐름 · 일상 3가지 수행 · 사찰 공양 추천',
    extraHeaderTitle: '심층 마음 수행 리포트',
    extraHeaderSub: '오늘 하루를 더욱 맑고 지혜롭게 보내는 세부 안내',
    extraZoneTitleScan: '부위별 마음 기운 살핌 (현대적 관상 풀이)',
    extraZoneTitleNoScan: '오늘의 4가지 마음 결 살핌',
    extraTimeTitle: '시간대별 마음 흐름 & 고요의 시간',
    extraGoldenTimePrefix: '오늘 가장 맑은 시간',
    extraGoldenBadge: '고요한 길시',
    extraConnectionTitle: '오늘의 선연(좋은 인연) & 방위 가이드',
    extraGoodZodiacLabel: '잘 어울리는 인연 띠',
    extraDirectionLabel: '마음이 트이는 방위',
    extraConnectionTipLabel: '인연 맺는 자비 팁',
    extraPracticeTitle: '일상 속 3가지 마음 수행 (말 · 생각 · 행동)',
    extraTempleBonusTitle: '오늘의 사찰 공양 · 차(茶) & 선(禪)의 한 마디',
    extraTempleFoodLabel: '추천 사찰 음식',
    extraTeaLabel: '어울리는 차 한 잔',
    extraZenMottoLabel: '선사의 한 줄 지혜',

    btnGoHome: '처음으로',
    btnRescan: '다시 스캔하기',
    btnViewAgain: '말씀 다시 받기',

    settingsTitle: '수행 엔진 설정',
    closeAria: '닫기',
    localEngineTitle: '내장 불교 법구·수행 엔진 (기본 · 무료)',
    localEngineDesc: '네트워크 전송 없이 기기 안에서 즉시 법구·화두·안색 진단을 생성합니다.',
    geminiEngineTitle: 'Google Gemini AI 심층 법문 연동 (선택)',
    geminiEngineDesc: '본인의 Gemini API 키를 입력하면 안색 지표에 맞춘 맞춤형 법문을 생성합니다. (사진은 전송되지 않음)',
    geminiKeyLabel: 'Gemini API Key',
    geminiModelLabel: '모델 이름',
    saveSettingsBtn: '설정 저장',

    tabHome: '법당',
    tabScan: '마음거울',
    tabPractice: '수행',
    tabCalendar: '절기',
    homeDailyVerseLabel: '오늘 산사의 한 줄 법구',
    homeMalaTileTitle: '나의 염주 · 연꽃',
    homeLunarTileTitle: '음력 · 불교 재일',
    homeProfileTitle: '나의 수행 프로필',
    homeProfileEdit: '수정',
    homeProfileDone: '완료',
    homeProfileUnset: '이름과 생년월일을 입력하면 사주·안색 맞춤 말씀을 드립니다',
    homeStartSectionTitle: '오늘의 마음 거울 비추기',
    homeCameraCardSub: '5초 정면 스캔 · 안색·사주 맞춤 법구와 화두',
    homeSoundBarTitle: '잠시 마음 내려놓기',

    practiceHubTitle: '108 염주 & 고요 명상실',
    practiceHubSub: '하루에 염주 한 알을 굴리며 호흡을 가다듬어 보세요',
    malaRollBtn: '염주 1알 굴리기',
    malaTapHint: '원을 가볍게 누르면 목탁 소리와 함께 염주 알이 올라갑니다',
    practiceGardenTitle: '나의 마음 연못 (연꽃 성장)',

    calendarHubTitle: '음력 절기 & 오늘의 화두 뽑기',
    calendarHubSub: '초하루·보름·주요 불교 재일과 한 줄 경전 말씀을 만나세요',
    calendarTodayLabel: '오늘의 음력',
    calendarUpcomingTitle: '주요 불교 재일 안내',
    calendarDrawTitle: '마음이 머무는 한 줄 법구 뽑기',
    calendarDrawBtn: '오늘의 법구 한 편 뽑기',
    calendarDrawAgainBtn: '다른 법구 뽑아보기',
  },

  en: {
    appBrandName: 'DayBuddha2U',
    appTagline: 'Today’s Buddha Word',
    appTitle: 'DayBuddha2U · Today’s Buddha Word',
    appShortTitle: 'DayBuddha2U',
    settingsAria: 'Open settings',
    languageAria: 'Select language',

    todayBadge: (dateText, lunarText) => `${dateText} · ${lunarText}`,
    heroSubLine1: 'Daily mindfulness reflecting the mirror of your heart',
    heroSubLine2: 'Scan your face to receive a matching Buddhist verse, contemplation & practice',
    nameLabel: 'Name',
    namePlaceholder: 'e.g. Jihye / Lotus',
    genderLabel: 'Gender',
    genderAria: 'Select gender',
    genderMale: 'Male',
    genderFemale: 'Female',
    birthDateLabel: 'Date of Birth',
    yearPlaceholder: 'Year',
    monthPlaceholder: 'Month',
    dayPlaceholder: 'Day',
    yearAria: 'Birth year',
    monthAria: 'Birth month',
    dayAria: 'Birth day',
    formatYearOption: (y) => `${y}`,
    formatMonthOption: (m) => `${m}`,
    formatDayOption: (d) => `${d}`,
    valNameRequired: 'Please enter your name.',
    valBirthRequired: 'Please select your full date of birth.',
    btnStartScan: 'Scan Mind Mirror with Camera',
    btnUploadPhoto: 'Scan from Photo',
    btnAnalyzing: 'Reading aura...',
    btnNoScan: 'Receive Without Scan',
    privacyLine1: 'All face scanning runs 100% on your device.',
    privacyLine2: 'Photos and video are never uploaded or stored externally.',
    practicePreviewBadge: (beads, streak) => `${beads} Mala Beads · ${streak}-day Streak`,

    errPhotoLoad: 'Could not load the image. Please choose another photo.',
    errPhotoNoFace: 'No face detected. Please upload a clear front-facing photo.',
    errPhotoAnalyze: 'Something went wrong while analyzing the photo.',

    back: 'Back',
    scanHeader: (name) => `${name ? `${name}’s ` : ''}Mind Mirror Scan`,
    switchCameraAria: 'Switch camera',
    openingCamera: 'Preparing camera & mind mirror...',
    waitMoment: 'Take a slow, gentle breath while we prepare',
    waitingFace: 'Center your face gently in the oval',
    cameraUnsupported: 'Camera is not supported here. Please use Photo Scan or Receive Without Scan.',
    cameraErrorTitle: 'Unable to Open Camera',
    cameraErrorFallback: 'Camera permission was denied or no camera was found.',
    takeOrPickPhoto: 'Take / Choose Photo',
    tryNoScanFromError: 'Receive Today’s Verse Without Scan',
    statusPreparing: 'Preparing',
    statusScanning: 'Reading Aura',
    statusLookFront: 'Look Gently Ahead',
    statusSearching: 'Finding Face',
    frontalLocked: 'Aligned',
    secondsLeft: 'sec left',
    guideHold: (sec) => `Breathe gently and hold for ${sec}s`,
    guideAlignCenter: 'Align your face calmly inside the oval',
    frontalReasons: {
      not_found: 'Looking for your face...',
      off_center: 'Please center your face gently',
      too_far: 'Move a little closer to the camera',
      yaw: 'Face straight toward the screen',
      roll: 'Keep your head level and relaxed',
      pitch: 'Look straight ahead comfortably',
      ok: 'Aligned! Breathe softly for 5 seconds',
    },
    liveSmileLabel: 'Warmth',
    liveVitalityLabel: 'Clarity',

    generatingTitle: 'Finding Today’s Dharma Teaching',
    generatingDescNoScan: (name) => `Reading today’s lunar rhythm and affinities for ${name || 'you'}.`,
    generatingDescScan: (name) => `Reflecting on ${name ? `${name}’s` : 'your'} expression and inner stillness.`,
    generatingDescLine2: 'Take one soft, deep breath in and out...',

    formatUserName: (name) => name,
    modeTagNoScan: 'Dharma Rhythm',
    modeTagFace: 'Mind Mirror',
    badgeNoScanLabel: 'Lotus Heart',
    badgeFaceLabel: 'Today’s Aura',
    clarityScoreLabel: 'Clarity',
    outOf100: 'out of 100',
    todayAuraPrefix: 'Today’s Aura',
    innerStateLabel: 'Inner Weather',
    overallReadingTitle: 'Today’s Mirror Reflection',
    auraCardTitleScan: 'Complexion & Mind Energy Reading',
    auraCardTitleNoScan: 'Today’s Affinity & Mind Energy',
    tagSmile: (score) => `Warmth ${score}%`,
    tagTension: (score) => `Tension ${score}%`,
    tagFaceShape: (val) => val,
    tagDayPillar: (val) => val,
    tagElement: (val) => `${val} Flow`,

    scriptureSectionTitle: 'Today’s Buddha Word & Contemplation',
    modernNoteLabel: 'Plain-Language Reflection',
    hwaduLabel: 'Today’s One-Line Question (Hwadu)',

    scoreUnit: (score) => `${score} pts`,
    threePoisonSectionTitle: 'Guard the Three Poisons',
    threePoisonCautionLevel: 'Level',
    threePoisonTipLabel: 'Gentle Practice Tip',

    luckySectionTitle: 'Buddhist Symbols & Blessing Card',
    luckyColorLabel: 'Temple Color',
    luckyItemLabel: 'Mindful Symbol',
    luckyDirectionLabel: 'Auspicious Direction',
    luckyTimeLabel: 'Calm Hour',
    talismanSectionLabel: 'Today’s Blessing Card (Save & Share)',
    btnSaveTalisman: 'Save Card Image',
    btnShareTalisman: 'Copy / Share',
    copiedToast: 'Blessing copied! Share warmth with someone dear.',
    savedToast: 'Blessing card image saved.',

    meritSectionTitle: 'Today’s Small Merit Practice',
    meritBtnComplete: 'Complete Merit (Roll 1 Mala Bead)',
    meritBtnDone: 'Today’s Merit Dedicated with Gratitude',
    meritBeadsStat: (beads) => `${beads} / 108 Beads`,
    meritStreakStat: (days) => `${days}-day Streak`,
    lotusStageNames: ['Lotus Seed', 'Fresh Sprout', 'Lotus Bud', 'Opening Blossom', 'Full White Lotus'],
    meritEncourage: 'Each small act of kindness blooms a pure lotus in the pond of your heart.',

    lunarSectionTitle: 'Lunar Calendar & 1-Min Meditation',
    lunarUpcomingPrefix: (name, dday, dateText) => `Next Observance: ${name} (D-${dday}, ${dateText})`,
    meditationTitle: '1-Min Breath · Singing Bowl · Moktak',
    meditationRecommendBanner: 'A hint of tension appeared in your brow. Take 1 calm minute with the singing bowl to unwind.',
    meditationBtnBowl: 'Singing Bowl',
    meditationBtnMoktak: 'Moktak Tap',
    meditationBtnStart: 'Start 1-Min Meditation',
    meditationBtnStop: 'Stop',
    meditationDoneMsg: '1-minute meditation complete. Carry this calm clarity into your day.',
    breathInhale: 'Breathe in gently (4s)',
    breathHold: 'Rest softly (2s)',
    breathExhale: 'Release your shoulders and exhale (6s)',
    prayerLabel: 'Short Aspiration Prayer',

    btnExtraDharma: 'Open Deeper Practice & Hourly Flow',
    btnExtraDharmaSub: 'Mind zones · Hourly serenity · 3 daily practices · Temple food & tea',
    extraHeaderTitle: 'Deep Mindfulness Report',
    extraHeaderSub: 'Extra guidance for a clearer, kinder day',
    extraZoneTitleScan: 'Mindful Facial Zone Insights',
    extraZoneTitleNoScan: 'Four Dimensions of Inner Balance',
    extraTimeTitle: 'Hourly Mind Flow & Golden Quiet Hour',
    extraGoldenTimePrefix: 'Clearest Hour Today',
    extraGoldenBadge: 'Serene Peak',
    extraConnectionTitle: 'Warm Connections & Auspicious Direction',
    extraGoodZodiacLabel: 'Harmonious Signs',
    extraDirectionLabel: 'Refreshing Direction',
    extraConnectionTipLabel: 'Compassion Tip',
    extraPracticeTitle: 'Three Everyday Practices (Speech · Mind · Action)',
    extraTempleBonusTitle: 'Temple Nourishment · Tea & Zen Wisdom',
    extraTempleFoodLabel: 'Temple Food',
    extraTeaLabel: 'Mindful Tea',
    extraZenMottoLabel: 'Zen Master’s Line',

    btnGoHome: 'Home',
    btnRescan: 'Scan Again',
    btnViewAgain: 'Refresh Verse',

    settingsTitle: 'Dharma Engine Settings',
    closeAria: 'Close',
    localEngineTitle: 'Built-in Buddhist Engine (Default · Free)',
    localEngineDesc: 'Runs completely locally with curated scriptures, hwadu, and aura diagnostics.',
    geminiEngineTitle: 'Google Gemini AI Reflection (Optional)',
    geminiEngineDesc: 'Enter your own Gemini API key for custom reflections (no photos are ever sent).',
    geminiKeyLabel: 'Gemini API Key',
    geminiModelLabel: 'Model Name',
    saveSettingsBtn: 'Save Settings',

    tabHome: 'Sanctuary',
    tabScan: 'Mirror',
    tabPractice: 'Practice',
    tabCalendar: 'Lunar',
    homeDailyVerseLabel: 'Daily Temple Verse',
    homeMalaTileTitle: 'Mala & Lotus',
    homeLunarTileTitle: 'Lunar & Rhythm',
    homeProfileTitle: 'Practitioner Profile',
    homeProfileEdit: 'Edit',
    homeProfileDone: 'Done',
    homeProfileUnset: 'Enter your name & birth date for personalized Saju & Dharma guidance',
    homeStartSectionTitle: 'Begin Mind Mirror',
    homeCameraCardSub: '5s calm scan · Tailored verse, aura & Saju harmony',
    homeSoundBarTitle: 'Instant Temple Chimes',

    practiceHubTitle: '108 Mala & Meditation Studio',
    practiceHubSub: 'Roll a bead with a gentle breath whenever you need calm',
    malaRollBtn: 'Roll 1 Mala Bead',
    malaTapHint: 'Tap the circle for a gentle wooden moktak chime',
    practiceGardenTitle: 'Lotus Pond Progress',

    calendarHubTitle: 'Lunar Observances & Dharma Draw',
    calendarHubSub: 'Monthly Buddhist lunar days & a quiet contemplation draw',
    calendarTodayLabel: 'Today’s Lunar Date',
    calendarUpcomingTitle: 'Key Buddhist Lunar Days',
    calendarDrawTitle: 'Draw a Quiet Dharma Verse',
    calendarDrawBtn: 'Draw Today’s Verse',
    calendarDrawAgainBtn: 'Draw Another Verse',
  },

  es: {
    appBrandName: 'DayBuddha2U',
    appTagline: 'Palabra de Buda Hoy',
    appTitle: 'DayBuddha2U · Palabra de Buda Hoy',
    appShortTitle: 'DayBuddha2U',
    settingsAria: 'Abrir ajustes',
    languageAria: 'Seleccionar idioma',

    todayBadge: (dateText, lunarText) => `${dateText} · ${lunarText}`,
    heroSubLine1: 'Práctica diaria para mirar el espejo de tu mente',
    heroSubLine2: 'Escanea tu rostro y recibe un verso budista y una reflexión para hoy',
    nameLabel: 'Nombre',
    namePlaceholder: 'Ej. Elena / Loto',
    genderLabel: 'Género',
    genderAria: 'Seleccionar género',
    genderMale: 'Hombre',
    genderFemale: 'Mujer',
    birthDateLabel: 'Fecha de nacimiento',
    yearPlaceholder: 'Año',
    monthPlaceholder: 'Mes',
    dayPlaceholder: 'Día',
    yearAria: 'Año',
    monthAria: 'Mes',
    dayAria: 'Día',
    formatYearOption: (y) => `${y}`,
    formatMonthOption: (m) => `${m}`,
    formatDayOption: (d) => `${d}`,
    valNameRequired: 'Por favor, ingresa tu nombre.',
    valBirthRequired: 'Selecciona tu fecha de nacimiento completa.',
    btnStartScan: 'Escanear Espejo Mental con Cámara',
    btnUploadPhoto: 'Subir Foto',
    btnAnalyzing: 'Analizando...',
    btnNoScan: 'Recibir sin Escaneo',
    privacyLine1: 'Todo el escaneo se procesa únicamente en tu dispositivo.',
    privacyLine2: 'Nunca subimos ni guardamos tus fotos ni video.',
    practicePreviewBadge: (beads, streak) => `${beads} cuentas · Racha de ${streak} días`,

    errPhotoLoad: 'No se pudo cargar la foto. Intenta con otra.',
    errPhotoNoFace: 'No se detectó un rostro frontal claro.',
    errPhotoAnalyze: 'Ocurrió un error al analizar la foto.',

    back: 'Volver',
    scanHeader: (name) => `Espejo mental${name ? ` de ${name}` : ''}`,
    switchCameraAria: 'Cambiar cámara',
    openingCamera: 'Preparando cámara y espejo mental...',
    waitMoment: 'Respira suavemente un instante',
    waitingFace: 'Coloca tu rostro en el centro',
    cameraUnsupported: 'Cámara no disponible. Usa Subir Foto o Recibir sin Escaneo.',
    cameraErrorTitle: 'No se pudo abrir la cámara',
    cameraErrorFallback: 'Permiso denegado o cámara no disponible.',
    takeOrPickPhoto: 'Tomar / Elegir Foto',
    tryNoScanFromError: 'Recibir Palabra sin Escaneo',
    statusPreparing: 'Preparando',
    statusScanning: 'Leyendo serenidad',
    statusLookFront: 'Mira al frente',
    statusSearching: 'Buscando rostro',
    frontalLocked: 'Centrado',
    secondsLeft: 's rest.',
    guideHold: (sec) => `Respira en calma y mantén ${sec}s`,
    guideAlignCenter: 'Alinea tu rostro suavemente dentro del óvalo',
    frontalReasons: {
      not_found: 'Buscando tu rostro...',
      off_center: 'Centra tu rostro en la pantalla',
      too_far: 'Acércate un poco más a la cámara',
      yaw: 'Mira de frente a la pantalla',
      roll: 'Mantén la cabeza recta y relajada',
      pitch: 'Mira hacia adelante con naturalidad',
      ok: '¡Listo! Respira tranquilo durante 5 segundos',
    },
    liveSmileLabel: 'Calidez',
    liveVitalityLabel: 'Claridad',

    generatingTitle: 'Buscando la enseñanza de hoy',
    generatingDescNoScan: (name) => `Consultando el calendario lunar y afinidades${name ? ` para ${name}` : ''}.`,
    generatingDescScan: (name) => `Leyendo la energía serena${name ? ` de ${name}` : ''}.`,
    generatingDescLine2: 'Inhala y exhala suavemente...',

    formatUserName: (name) => name,
    modeTagNoScan: 'Afinidad',
    modeTagFace: 'Espejo Facial',
    badgeNoScanLabel: 'Corazón Loto',
    badgeFaceLabel: 'Aura de Hoy',
    clarityScoreLabel: 'Claridad',
    outOf100: 'de 100',
    todayAuraPrefix: 'Energía de Hoy',
    innerStateLabel: 'Clima Interior',
    overallReadingTitle: 'Reflejo del Espejo Mental',
    auraCardTitleScan: 'Diagnóstico de Rostro y Mente',
    auraCardTitleNoScan: 'Energía e Intuición de Hoy',
    tagSmile: (score) => `Sonrisa ${score}%`,
    tagTension: (score) => `Tensión ${score}%`,
    tagFaceShape: (val) => val,
    tagDayPillar: (val) => val,
    tagElement: (val) => `Flujo ${val}`,

    scriptureSectionTitle: 'Palabra de Buda y Pregunta del Día',
    modernNoteLabel: 'Explicación Cotidiana',
    hwaduLabel: 'Pregunta para Meditar Hoy',

    scoreUnit: (score) => `${score} pts`,
    threePoisonSectionTitle: 'Atención Plena: Los Tres Venenos',
    threePoisonCautionLevel: 'Nivel de Atención',
    threePoisonTipLabel: 'Consejo de Calma',

    luckySectionTitle: 'Símbolos Budistas y Tarjeta de Bendición',
    luckyColorLabel: 'Color del Templo',
    luckyItemLabel: 'Objeto Armónico',
    luckyDirectionLabel: 'Dirección Favorable',
    luckyTimeLabel: 'Hora Serena',
    talismanSectionLabel: 'Frase Protectora (Guardar / Compartir)',
    btnSaveTalisman: 'Guardar Imagen',
    btnShareTalisman: 'Copiar / Compartir',
    copiedToast: 'Frase copiada para compartir.',
    savedToast: 'Tarjeta guardada correctamente.',

    meritSectionTitle: 'Pequeña Misión de Mérito',
    meritBtnComplete: 'Completar Mérito (Girar 1 cuenta)',
    meritBtnDone: 'Mérito de hoy completado con gratitud',
    meritBeadsStat: (beads) => `${beads} / 108 cuentas`,
    meritStreakStat: (days) => `Racha ${days}d`,
    lotusStageNames: ['Semilla', 'Brote', 'Capullo', 'Loto Abriendo', 'Loto Pleno'],
    meritEncourage: 'Cada pequeño gesto amable hace florecer el loto interior.',

    lunarSectionTitle: 'Calendario Lunar y Meditación de 1 Min',
    lunarUpcomingPrefix: (name, dday, dateText) => `Próxima fecha: ${name} (D-${dday}, ${dateText})`,
    meditationTitle: 'Respiración 1 Min · Cuenco · Moktak',
    meditationRecommendBanner: 'Se percibe algo de tensión. Dedica 1 minuto de respiración con el cuenco tibetano.',
    meditationBtnBowl: 'Cuenco',
    meditationBtnMoktak: 'Moktak',
    meditationBtnStart: 'Iniciar 1 Min',
    meditationBtnStop: 'Detener',
    meditationDoneMsg: 'Meditación completada. Lleva esta paz contigo hoy.',
    breathInhale: 'Inhala suavemente (4s)',
    breathHold: 'Sostén en calma (2s)',
    breathExhale: 'Suelta los hombros y exhala (6s)',
    prayerLabel: 'Breve Oración de Aspiración',

    btnExtraDharma: 'Ver Guía Profunda y Flujo por Horas',
    btnExtraDharmaSub: 'Zonas del rostro · Horas de calma · 3 prácticas · Cocina de templo',
    extraHeaderTitle: 'Informe Profundo de Práctica',
    extraHeaderSub: 'Guía detallada para un día sereno',
    extraZoneTitleScan: 'Lectura de Zonas de Serenidad',
    extraZoneTitleNoScan: 'Cuatro Pilares de Equilibrio',
    extraTimeTitle: 'Flujo Mental por Horarios',
    extraGoldenTimePrefix: 'Hora más clara hoy',
    extraGoldenBadge: 'Hora Serena',
    extraConnectionTitle: 'Afinidades y Dirección Favorable',
    extraGoodZodiacLabel: 'Signos Afines',
    extraDirectionLabel: 'Dirección Armónica',
    extraConnectionTipLabel: 'Consejo de Compasión',
    extraPracticeTitle: '3 Prácticas Diarias (Palabra · Mente · Acción)',
    extraTempleBonusTitle: 'Cocina de Templo · Té y Sabiduría Zen',
    extraTempleFoodLabel: 'Plato Recomendado',
    extraTeaLabel: 'Té Armónico',
    extraZenMottoLabel: 'Frase Zen',

    btnGoHome: 'Inicio',
    btnRescan: 'Escanear de Nuevo',
    btnViewAgain: 'Ver de Nuevo',

    settingsTitle: 'Ajustes del Motor',
    closeAria: 'Cerrar',
    localEngineTitle: 'Motor Budista Local (Gratis)',
    localEngineDesc: 'Genera enseñanzas y análisis directamente en tu dispositivo.',
    geminiEngineTitle: 'Google Gemini AI (Opcional)',
    geminiEngineDesc: 'Usa tu propia clave API de Gemini (sin enviar fotos).',
    geminiKeyLabel: 'Clave API de Gemini',
    geminiModelLabel: 'Modelo',
    saveSettingsBtn: 'Guardar',

    tabHome: 'Templo',
    tabScan: 'Espejo',
    tabPractice: 'Práctica',
    tabCalendar: 'Lunar',
    homeDailyVerseLabel: 'Verso del Día',
    homeMalaTileTitle: 'Mala y Loto',
    homeLunarTileTitle: 'Calendario Lunar',
    homeProfileTitle: 'Tu Perfil',
    homeProfileEdit: 'Editar',
    homeProfileDone: 'Listo',
    homeProfileUnset: 'Ingresa tu nombre y nacimiento para recibir tu guía',
    homeStartSectionTitle: 'Iniciar Espejo Mental',
    homeCameraCardSub: 'Escaneo de 5s · Verso y armonía personalizada',
    homeSoundBarTitle: 'Sonidos del Templo',

    practiceHubTitle: 'Mala 108 y Meditación',
    practiceHubSub: 'Gira una cuenta con una respiración serena',
    malaRollBtn: 'Girar 1 Cuenta',
    malaTapHint: 'Toca el círculo para escuchar el moktak',
    practiceGardenTitle: 'Tu Jardín de Loto',

    calendarHubTitle: 'Calendario Lunar y Verso',
    calendarHubSub: 'Fechas budistas lunares y lectura contemplativa',
    calendarTodayLabel: 'Fecha Lunar de Hoy',
    calendarUpcomingTitle: 'Fechas Budistas Mensuales',
    calendarDrawTitle: 'Sacar un Verso de Calma',
    calendarDrawBtn: 'Sacar Verso',
    calendarDrawAgainBtn: 'Sacar Otro Verso',
  },

  fr: {
    appBrandName: 'DayBuddha2U',
    appTagline: 'Parole du Bouddha du Jour',
    appTitle: 'DayBuddha2U · Parole du Bouddha du Jour',
    appShortTitle: 'DayBuddha2U',
    settingsAria: 'Paramètres',
    languageAria: 'Choisir la langue',

    todayBadge: (dateText, lunarText) => `${dateText} · ${lunarText}`,
    heroSubLine1: 'Pratique quotidienne dans le miroir de l’esprit',
    heroSubLine2: 'Scannez votre visage pour recevoir un sutra et une méditation du jour',
    nameLabel: 'Prénom',
    namePlaceholder: 'Ex. Claire / Lotus',
    genderLabel: 'Genre',
    genderAria: 'Sélectionner le genre',
    genderMale: 'Homme',
    genderFemale: 'Femme',
    birthDateLabel: 'Date de naissance',
    yearPlaceholder: 'Année',
    monthPlaceholder: 'Mois',
    dayPlaceholder: 'Jour',
    yearAria: 'Année',
    monthAria: 'Mois',
    dayAria: 'Jour',
    formatYearOption: (y) => `${y}`,
    formatMonthOption: (m) => `${m}`,
    formatDayOption: (d) => `${d}`,
    valNameRequired: 'Veuillez saisir votre prénom.',
    valBirthRequired: 'Veuillez choisir votre date de naissance complète.',
    btnStartScan: 'Scanner le Miroir du Cœur',
    btnUploadPhoto: 'Choisir une Photo',
    btnAnalyzing: 'Analyse...',
    btnNoScan: 'Recevoir sans Scan',
    privacyLine1: 'L’analyse faciale s’effectue uniquement sur votre appareil.',
    privacyLine2: 'Aucune photo ni vidéo n’est envoyée ou conservée.',
    practicePreviewBadge: (beads, streak) => `${beads} perles · Série de ${streak} jours`,

    errPhotoLoad: 'Impossible de charger cette photo.',
    errPhotoNoFace: 'Aucun visage de face détecté.',
    errPhotoAnalyze: 'Erreur lors de l’analyse de la photo.',

    back: 'Retour',
    scanHeader: (name) => `Miroir du cœur${name ? ` · ${name}` : ''}`,
    switchCameraAria: 'Changer de caméra',
    openingCamera: 'Préparation de la caméra...',
    waitMoment: 'Respirez calmement un instant',
    waitingFace: 'Placez votre visage au centre',
    cameraUnsupported: 'Caméra indisponible. Utilisez Photo ou Recevoir sans Scan.',
    cameraErrorTitle: 'Caméra indisponible',
    cameraErrorFallback: 'Autorisation refusée ou caméra introuvable.',
    takeOrPickPhoto: 'Prendre / Choisir une Photo',
    tryNoScanFromError: 'Recevoir sans Scan',
    statusPreparing: 'Préparation',
    statusScanning: 'Lecture sereine',
    statusLookFront: 'Regardez de face',
    statusSearching: 'Recherche',
    frontalLocked: 'Aligné',
    secondsLeft: 's',
    guideHold: (sec) => `Respirez paisiblement encore ${sec}s`,
    guideAlignCenter: 'Alignez doucement votre visage dans l’ovale',
    frontalReasons: {
      not_found: 'Recherche de votre visage...',
      off_center: 'Centrez votre visage sur l’écran',
      too_far: 'Rapprochez-vous un peu de la caméra',
      yaw: 'Regardez droit devant vous',
      roll: 'Gardez la tête bien droite',
      pitch: 'Regardez confortablement de face',
      ok: 'Parfait ! Respirez calmement 5 secondes',
    },
    liveSmileLabel: 'Douceur',
    liveVitalityLabel: 'Clarté',

    generatingTitle: 'Recherche de votre enseignement',
    generatingDescNoScan: (name) => `Observation du cycle lunaire${name ? ` pour ${name}` : ''}.`,
    generatingDescScan: (name) => `Lecture apaisée de l’aura${name ? ` de ${name}` : ''}.`,
    generatingDescLine2: 'Prenez une inspiration douce et profonde...',

    formatUserName: (name) => name,
    modeTagNoScan: 'Cycle Lunaire',
    modeTagFace: 'Miroir Facial',
    badgeNoScanLabel: 'Cœur de Lotus',
    badgeFaceLabel: 'Aura du Jour',
    clarityScoreLabel: 'Clarté',
    outOf100: 'sur 100',
    todayAuraPrefix: 'Aura du Jour',
    innerStateLabel: 'Météo Intérieure',
    overallReadingTitle: 'Reflet du Miroir Mental',
    auraCardTitleScan: 'Diagnostic du Visage et de l’Esprit',
    auraCardTitleNoScan: 'Énergie Intérieure du Jour',
    tagSmile: (score) => `Sourire ${score}%`,
    tagTension: (score) => `Tension ${score}%`,
    tagFaceShape: (val) => val,
    tagDayPillar: (val) => val,
    tagElement: (val) => `Flux ${val}`,

    scriptureSectionTitle: 'Parole du Bouddha & Question du Jour',
    modernNoteLabel: 'Éclairage Moderne',
    hwaduLabel: 'Question de Contemplation',

    scoreUnit: (score) => `${score} pts`,
    threePoisonSectionTitle: 'Vigilance : Les Trois Poisons',
    threePoisonCautionLevel: 'Niveau d’Attention',
    threePoisonTipLabel: 'Conseil d’Apaisement',

    luckySectionTitle: 'Symboles Bouddhistes & Carte Bénédiction',
    luckyColorLabel: 'Couleur du Temple',
    luckyItemLabel: 'Objet Symbole',
    luckyDirectionLabel: 'Direction Favorable',
    luckyTimeLabel: 'Heure Paisible',
    talismanSectionLabel: 'Phrase Protectrice (Enregistrer / Partager)',
    btnSaveTalisman: 'Enregistrer la Carte',
    btnShareTalisman: 'Copier / Partager',
    copiedToast: 'Phrase copiée ! Partagez cette sérénité.',
    savedToast: 'Image de la carte enregistrée.',

    meritSectionTitle: 'Petit Mérite Quotidien',
    meritBtnComplete: 'Valider le Mérite (1 Perle de Mala)',
    meritBtnDone: 'Mérite du jour accompli avec gratitude',
    meritBeadsStat: (beads) => `${beads} / 108 perles`,
    meritStreakStat: (days) => `Série ${days}j`,
    lotusStageNames: ['Graine', 'Jeune Pousse', 'Bouton', 'Lotus Éclos', 'Lotus Blanc'],
    meritEncourage: 'Chaque geste bienveillant fait éclore le lotus intérieur.',

    lunarSectionTitle: 'Calendrier Lunaire & Méditation 1 Min',
    lunarUpcomingPrefix: (name, dday, dateText) => `Prochaine date : ${name} (J-${dday}, ${dateText})`,
    meditationTitle: 'Respiration 1 Min · Bol · Moktak',
    meditationRecommendBanner: 'Une légère tension se lit sur votre front. Prenez 1 minute avec le bol chantant.',
    meditationBtnBowl: 'Bol Chantant',
    meditationBtnMoktak: 'Moktak',
    meditationBtnStart: 'Démarrer 1 Min',
    meditationBtnStop: 'Arrêter',
    meditationDoneMsg: 'Méditation terminée. Poursuivez votre journée avec calme.',
    breathInhale: 'Inspirez doucement (4s)',
    breathHold: 'Suspendez paisiblement (2s)',
    breathExhale: 'Relâchez les épaules et expirez (6s)',
    prayerLabel: 'Courte Prière d’Aspiration',

    btnExtraDharma: 'Ouvrir le Guide Approfondi & Horaires',
    btnExtraDharmaSub: 'Zones d’esprit · Horaires sereins · 3 pratiques · Cuisine de temple',
    extraHeaderTitle: 'Rapport Approfondi de Pratique',
    extraHeaderSub: 'Conseils détaillés pour une journée lucide',
    extraZoneTitleScan: 'Lecture des Zones de Sérénité',
    extraZoneTitleNoScan: 'Quatre Piliers d’Équilibre',
    extraTimeTitle: 'Flux Mental par Tranche Horaire',
    extraGoldenTimePrefix: 'Moment le plus clair',
    extraGoldenBadge: 'Heure Sereine',
    extraConnectionTitle: 'Belles Rencontres & Direction',
    extraGoodZodiacLabel: 'Signes Harmonieux',
    extraDirectionLabel: 'Direction Apaisante',
    extraConnectionTipLabel: 'Conseil de Bienveillance',
    extraPracticeTitle: '3 Pratiques Quotidiennes (Parole · Esprit · Acte)',
    extraTempleBonusTitle: 'Cuisine de Temple · Thé & Mot Zen',
    extraTempleFoodLabel: 'Plat de Temple',
    extraTeaLabel: 'Thé Conseillé',
    extraZenMottoLabel: 'Parole Zen',

    btnGoHome: 'Accueil',
    btnRescan: 'Scanner à Nouveau',
    btnViewAgain: 'Relire',

    settingsTitle: 'Paramètres du Moteur',
    closeAria: 'Fermer',
    localEngineTitle: 'Moteur Bouddhiste Local (Gratuit)',
    localEngineDesc: 'Fonctionne entièrement sur votre appareil sans envoi de données.',
    geminiEngineTitle: 'Google Gemini AI (Optionnel)',
    geminiEngineDesc: 'Saisissez votre clé API Gemini (aucune photo envoyée).',
    geminiKeyLabel: 'Clé API Gemini',
    geminiModelLabel: 'Modèle',
    saveSettingsBtn: 'Enregistrer',

    tabHome: 'Temple',
    tabScan: 'Miroir',
    tabPractice: 'Pratique',
    tabCalendar: 'Lunaire',
    homeDailyVerseLabel: 'Parole du Matin',
    homeMalaTileTitle: 'Mala & Lotus',
    homeLunarTileTitle: 'Cycle Lunaire',
    homeProfileTitle: 'Votre Profil',
    homeProfileEdit: 'Modifier',
    homeProfileDone: 'Valider',
    homeProfileUnset: 'Indiquez votre prénom et date de naissance pour votre lecture',
    homeStartSectionTitle: 'Ouvrir le Miroir',
    homeCameraCardSub: 'Scan calme de 5s · Sutra & harmonie du jour',
    homeSoundBarTitle: 'Sons du Temple',

    practiceHubTitle: 'Mala 108 & Méditation',
    practiceHubSub: 'Faites glisser une perle au rythme de votre souffle',
    malaRollBtn: 'Avancer 1 Perle',
    malaTapHint: 'Touchez le cercle pour un tintement de moktak',
    practiceGardenTitle: 'Votre Jardin de Lotus',

    calendarHubTitle: 'Calendrier Lunaire & Sutra',
    calendarHubSub: 'Jours lunaires bouddhistes et tirage contemplatif',
    calendarTodayLabel: 'Date Lunaire',
    calendarUpcomingTitle: 'Repères Lunaires Bouddhistes',
    calendarDrawTitle: 'Tirer une Parole Sereine',
    calendarDrawBtn: 'Tirer une Parole',
    calendarDrawAgainBtn: 'Autre Parole',
  },

  ru: {
    appBrandName: 'DayBuddha2U',
    appTagline: 'Слово Будды на сегодня',
    appTitle: 'DayBuddha2U · Слово Будды на сегодня',
    appShortTitle: 'DayBuddha2U',
    settingsAria: 'Настройки',
    languageAria: 'Выбор языка',

    todayBadge: (dateText, lunarText) => `${dateText} · ${lunarText}`,
    heroSubLine1: 'Ежедневная практика в зеркале сердца',
    heroSubLine2: 'Сканируйте лицо, чтобы получить мудрое наставление и практику на день',
    nameLabel: 'Имя',
    namePlaceholder: 'Напр. Анна / Лотос',
    genderLabel: 'Пол',
    genderAria: 'Выбрать пол',
    genderMale: 'Муж.',
    genderFemale: 'Жен.',
    birthDateLabel: 'Дата рождения',
    yearPlaceholder: 'Год',
    monthPlaceholder: 'Мес.',
    dayPlaceholder: 'День',
    yearAria: 'Год',
    monthAria: 'Месяц',
    dayAria: 'День',
    formatYearOption: (y) => `${y}`,
    formatMonthOption: (m) => `${m}`,
    formatDayOption: (d) => `${d}`,
    valNameRequired: 'Пожалуйста, введите имя.',
    valBirthRequired: 'Пожалуйста, укажите полную дату рождения.',
    btnStartScan: 'Сканировать Зеркало Ума',
    btnUploadPhoto: 'Загрузить фото',
    btnAnalyzing: 'Анализ...',
    btnNoScan: 'Получить без скана',
    privacyLine1: 'Анализ лица выполняется только на вашем устройстве.',
    privacyLine2: 'Фото и видео никогда не отправляются на сервер.',
    practicePreviewBadge: (beads, streak) => `Чётки: ${beads} · Серия ${streak} дн.`,

    errPhotoLoad: 'Не удалось загрузить фото.',
    errPhotoNoFace: 'Лицо не найдено. Выберите чёткое фото анфас.',
    errPhotoAnalyze: 'Ошибка при анализе фото.',

    back: 'Назад',
    scanHeader: (name) => `Зеркало ума${name ? ` · ${name}` : ''}`,
    switchCameraAria: 'Переключить камеру',
    openingCamera: 'Подготовка камеры...',
    waitMoment: 'Сделайте мягкий спокойный вдох',
    waitingFace: 'Расположите лицо по центру',
    cameraUnsupported: 'Камера недоступна. Загрузите фото или выберите режим без скана.',
    cameraErrorTitle: 'Не удалось открыть камеру',
    cameraErrorFallback: 'Доступ к камере отклонён или устройство не найдено.',
    takeOrPickPhoto: 'Сделать / Выбрать фото',
    tryNoScanFromError: 'Получить наставление без скана',
    statusPreparing: 'Подготовка',
    statusScanning: 'Чтение ауры',
    statusLookFront: 'Смотрите прямо',
    statusSearching: 'Поиск лица',
    frontalLocked: 'Ровно',
    secondsLeft: 'сек',
    guideHold: (sec) => `Дышите спокойно ещё ${sec} сек`,
    guideAlignCenter: 'Мягко расположите лицо внутри овала',
    frontalReasons: {
      not_found: 'Ищем ваше лицо...',
      off_center: 'Расположите лицо по центру экрана',
      too_far: 'Подойдите чуть ближе к камере',
      yaw: 'Поверните лицо прямо к экрану',
      roll: 'Держите голову ровно',
      pitch: 'Смотрите прямо и расслабленно',
      ok: 'Готово! Дышите спокойно 5 секунд',
    },
    liveSmileLabel: 'Теплота',
    liveVitalityLabel: 'Ясность',

    generatingTitle: 'Подбираем мудрое слово на сегодня',
    generatingDescNoScan: (name) => `Смотрим лунный ритм и гармонию${name ? ` для ${name}` : ''}.`,
    generatingDescScan: (name) => `Бережно читаем настроение${name ? ` · ${name}` : ''}.`,
    generatingDescLine2: 'Сделайте спокойный вдох и мягкий выдох...',

    formatUserName: (name) => name,
    modeTagNoScan: 'Лунный ритм',
    modeTagFace: 'Зеркало лица',
    badgeNoScanLabel: 'Сердце Лотоса',
    badgeFaceLabel: 'Аура дня',
    clarityScoreLabel: 'Ясность',
    outOf100: 'из 100',
    todayAuraPrefix: 'Энергия дня',
    innerStateLabel: 'Внутренний настрой',
    overallReadingTitle: 'Отражение Зеркала Ума',
    auraCardTitleScan: 'Состояние лица и души',
    auraCardTitleNoScan: 'Энергия гармонии на сегодня',
    tagSmile: (score) => `Улыбка ${score}%`,
    tagTension: (score) => `Напряж. ${score}%`,
    tagFaceShape: (val) => val,
    tagDayPillar: (val) => val,
    tagElement: (val) => `Поток: ${val}`,

    scriptureSectionTitle: 'Слово Будды и вопрос дня',
    modernNoteLabel: 'Простое пояснение',
    hwaduLabel: 'Вопрос для размышления',

    scoreUnit: (score) => `${score} б.`,
    threePoisonSectionTitle: 'Осознанность: Три яда ума',
    threePoisonCautionLevel: 'Уровень внимания',
    threePoisonTipLabel: 'Совет для покоя',

    luckySectionTitle: 'Буддийские символы и карточка-оберег',
    luckyColorLabel: 'Цвет храма',
    luckyItemLabel: 'Символ дня',
    luckyDirectionLabel: 'Благоприятная сторона',
    luckyTimeLabel: 'Тихий час',
    talismanSectionLabel: 'Фраза-оберег (Сохранить / Поделиться)',
    btnSaveTalisman: 'Сохранить карточку',
    btnShareTalisman: 'Копировать / Поделиться',
    copiedToast: 'Фраза скопирована! Поделитесь теплом.',
    savedToast: 'Карточка-оберег сохранена.',

    meritSectionTitle: 'Малое доброе дело на сегодня',
    meritBtnComplete: 'Выполнить дело (+1 бусина чёток)',
    meritBtnDone: 'Доброе дело дня исполнено с благодарностью',
    meritBeadsStat: (beads) => `${beads} / 108 бусин`,
    meritStreakStat: (days) => `Серия ${days} дн.`,
    lotusStageNames: ['Семя', 'Росток', 'Бутон', 'Расцвет', 'Белый лотос'],
    meritEncourage: 'Каждое малое доброе дело помогает расцвести внутреннему лотосу.',

    lunarSectionTitle: 'Лунный календарь и медитация 1 мин',
    lunarUpcomingPrefix: (name, dday, dateText) => `Ближайший день: ${name} (D-${dday}, ${dateText})`,
    meditationTitle: 'Дыхание 1 мин · Чаша · Моктак',
    meditationRecommendBanner: 'Заметно лёгкое напряжение. Подарите себе 1 минуту спокойного дыхания под поющую чашу.',
    meditationBtnBowl: 'Поющая чаша',
    meditationBtnMoktak: 'Моктак',
    meditationBtnStart: 'Начать 1 мин',
    meditationBtnStop: 'Остановить',
    meditationDoneMsg: 'Медитация завершена. Сохраняйте эту ясность весь день.',
    breathInhale: 'Мягкий вдох (4 сек)',
    breathHold: 'Спокойная пауза (2 сек)',
    breathExhale: 'Расслабьте плечи и выдохните (6 сек)',
    prayerLabel: 'Короткое благопожелание',

    btnExtraDharma: 'Открыть подробную практику и часы дня',
    btnExtraDharmaSub: 'Зоны лица · Тихие часы · 3 практики · Храмовая кухня и чай',
    extraHeaderTitle: 'Глубокий отчёт практики',
    extraHeaderSub: 'Подробные ориентиры для ясного дня',
    extraZoneTitleScan: 'Чтение зон спокойствия',
    extraZoneTitleNoScan: 'Четыре опоры равновесия',
    extraTimeTitle: 'Ритм ума по часам дня',
    extraGoldenTimePrefix: 'Самый ясный час',
    extraGoldenBadge: 'Тихий пик',
    extraConnectionTitle: 'Добрые встречи и направление',
    extraGoodZodiacLabel: 'Гармоничные знаки',
    extraDirectionLabel: 'Благоприятная сторона',
    extraConnectionTipLabel: 'Совет доброты',
    extraPracticeTitle: '3 практики дня (Речь · Ум · Дело)',
    extraTempleBonusTitle: 'Храмовая кухня · Чай и дзен-мудрость',
    extraTempleFoodLabel: 'Блюдо дня',
    extraTeaLabel: 'Подходящий чай',
    extraZenMottoLabel: 'Строка мастера дзен',

    btnGoHome: 'На главную',
    btnRescan: 'Сканировать снова',
    btnViewAgain: 'Обновить',

    settingsTitle: 'Настройки движка',
    closeAria: 'Закрыть',
    localEngineTitle: 'Встроенный буддийский движок (Бесплатно)',
    localEngineDesc: 'Работает полностью локально на вашем устройстве.',
    geminiEngineTitle: 'Google Gemini AI (По желанию)',
    geminiEngineDesc: 'Введите свой API-ключ Gemini (фото не отправляются).',
    geminiKeyLabel: 'Gemini API Key',
    geminiModelLabel: 'Модель',
    saveSettingsBtn: 'Сохранить',

    tabHome: 'Храм',
    tabScan: 'Зеркало',
    tabPractice: 'Практика',
    tabCalendar: 'Лунный',
    homeDailyVerseLabel: 'Строка дня',
    homeMalaTileTitle: 'Чётки и Лотос',
    homeLunarTileTitle: 'Лунный ритм',
    homeProfileTitle: 'Ваш профиль',
    homeProfileEdit: 'Изменить',
    homeProfileDone: 'Готово',
    homeProfileUnset: 'Укажите имя и дату рождения для личного наставления',
    homeStartSectionTitle: 'Открыть Зеркало Ума',
    homeCameraCardSub: 'Спокойный скан 5с · Слово Будды и гармония дня',
    homeSoundBarTitle: 'Звуки храма',

    practiceHubTitle: 'Чётки 108 и Медитация',
    practiceHubSub: 'Перебирайте бусину чёток в ритме спокойного дыхания',
    malaRollBtn: 'Сдвинуть бусину',
    malaTapHint: 'Коснитесь круга для мягкого звука моктака',
    practiceGardenTitle: 'Сад Лотоса',

    calendarHubTitle: 'Лунный календарь и Слово',
    calendarHubSub: 'Буддийские лунные дни и случайное наставление',
    calendarTodayLabel: 'Лунная дата сегодня',
    calendarUpcomingTitle: 'Важные лунные дни',
    calendarDrawTitle: 'Вытянуть мудрую строку',
    calendarDrawBtn: 'Получить строку',
    calendarDrawAgainBtn: 'Другая строка',
  },
};

export const ELEMENT_NAME_I18N: Record<LanguageCode, Record<FiveElement, string>> = {
  ko: { '목(木)': '나무', '화(火)': '불꽃', '토(土)': '대지', '금(金)': '맑은 쇠', '수(水)': '맑은 물' },
  en: { '목(木)': 'Wood', '화(火)': 'Fire', '토(土)': 'Earth', '금(金)': 'Metal', '수(水)': 'Water' },
  es: { '목(木)': 'Madera', '화(火)': 'Fuego', '토(土)': 'Tierra', '금(金)': 'Metal', '수(水)': 'Agua' },
  fr: { '목(木)': 'Bois', '화(火)': 'Feu', '토(土)': 'Terre', '금(金)': 'Métal', '수(水)': 'Eau' },
  ru: { '목(木)': 'Дерево', '화(火)': 'Огонь', '토(土)': 'Земля', '금(金)': 'Металл', '수(水)': 'Вода' },
};

export const FACE_SHAPE_I18N: Record<LanguageCode, Record<FaceShapeType, string>> = {
  ko: { 계란형: '단정한 계란형', 둥근형: '온화한 둥근형', 각진형: '듬직한 각진형', 긴형: '차분한 긴형', 하트형: '부드러운 하트형', 역삼각형: '맑은 역삼각형' },
  en: { 계란형: 'Balanced Oval', 둥근형: 'Gentle Round', 각진형: 'Steady Square', 긴형: 'Calm Long', 하트형: 'Soft Heart', 역삼각형: 'Clear Tapered' },
  es: { 계란형: 'Ovalado', 둥근형: 'Redondo', 각진형: 'Firme', 긴형: 'Alargado', 하트형: 'Corazón', 역삼각형: 'Suave' },
  fr: { 계란형: 'Ovale', 둥근형: 'Rond', 각진형: 'Carré', 긴형: 'Allongé', 하트형: 'Cœur', 역삼각형: 'Affiné' },
  ru: { 계란형: 'Овальное', 둥근형: 'Круглое', 각진형: 'Твёрдое', 긴형: 'Вытянутое', 하트형: 'Сердце', 역삼각형: 'Изящное' },
};

export const EXPRESSION_I18N: Record<LanguageCode, Record<ExpressionType, string>> = {
  ko: {
    '밝고 환한 미소': '밝고 환한 연꽃 미소',
    '온화하고 편안한 미소': '온화하고 편안한 미소',
    '차분하고 안정된 표정': '차분하고 고요한 표정',
    '진지하고 또렷한 집중': '깊고 또렷한 집중',
    '생기 있고 호기심 어린 표정': '맑고 생기 있는 눈빛',
    '살짝 피곤하거나 굳은 표정': '약간의 피로와 긴장',
  },
  en: {
    '밝고 환한 미소': 'Radiant Lotus Smile',
    '온화하고 편안한 미소': 'Warm Gentle Smile',
    '차분하고 안정된 표정': 'Calm Stillness',
    '진지하고 또렷한 집중': 'Deep Clear Focus',
    '생기 있고 호기심 어린 표정': 'Bright Curiously Alive',
    '살짝 피곤하거나 굳은 표정': 'Subtle Fatigue & Tension',
  },
  es: {
    '밝고 환한 미소': 'Sonrisa Luminosa',
    '온화하고 편안한 미소': 'Sonrisa Serena',
    '차분하고 안정된 표정': 'Calma Estable',
    '진지하고 또렷한 집중': 'Enfoque Profundo',
    '생기 있고 호기심 어린 표정': 'Mirada Viva',
    '살짝 피곤하거나 굳은 표정': 'Leve Cansancio',
  },
  fr: {
    '밝고 환한 미소': 'Sourire Radieux',
    '온화하고 편안한 미소': 'Sourire Paisible',
    '차분하고 안정된 표정': 'Calme Posé',
    '진지하고 또렷한 집중': 'Concentration Claire',
    '생기 있고 호기심 어린 표정': 'Regard Vif',
    '살짝 피곤하거나 굳은 표정': 'Légère Fatigue',
  },
  ru: {
    '밝고 환한 미소': 'Светлая улыбка',
    '온화하고 편안한 미소': 'Мягкая улыбка',
    '차분하고 안정된 표정': 'Тихое спокойствие',
    '진지하고 또렷한 집중': 'Ясная собранность',
    '생기 있고 호기심 어린 표정': 'Живой взгляд',
    '살짝 피곤하거나 굳은 표정': 'Лёгкая усталость',
  },
};

export function localizeGender(gender: GenderType, lang: LanguageCode): string {
  const t = UI_TEXT[lang];
  return gender === '여성' ? t.genderFemale : t.genderMale;
}

export const GEMINI_LANG_INSTRUCTION: Record<LanguageCode, string> = {
  ko: 'natural, warm Korean (easy everyday words, avoiding heavy obscure Hanja)',
  en: 'warm, clear, natural English',
  es: 'warm, natural Spanish',
  fr: 'warm, natural French',
  ru: 'warm, natural Russian',
};
