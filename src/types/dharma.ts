export type LanguageCode = 'ko' | 'en' | 'es' | 'fr' | 'ru';

export type FaceShapeType =
  | '계란형'
  | '둥근형'
  | '각진형'
  | '긴형'
  | '하트형'
  | '역삼각형';

export type ExpressionType =
  | '밝고 환한 미소'
  | '온화하고 편안한 미소'
  | '차분하고 안정된 표정'
  | '진지하고 또렷한 집중'
  | '생기 있고 호기심 어린 표정'
  | '살짝 피곤하거나 굳은 표정';

export type EyebrowShapeType =
  | '부드러운 아치형 눈썹'
  | '반듯하고 곧은 일자 눈썹'
  | '자신감 넘치는 상승형 눈썹'
  | '순하고 원만한 완만 눈썹';

export type EyeTiltType =
  | '자신감 있고 매력적인 눈매'
  | '선하고 부드러운 순한 눈매'
  | '안정되고 편안한 수평 눈매';

export type NoseType =
  | '도톰하고 듬직한 코 (재물 저장형)'
  | '오똑하고 곧은 코 (명예·실속형)'
  | '균형 잡힌 단정한 코 (안정형)';

export interface SamjeongRatio {
  upper: number;
  middle: number;
  lower: number;
  dominant: '이마' | '코·눈' | '턱·입' | '균형';
}

export interface FaceMetrics {
  smileScore: number;
  vitalityScore: number;
  symmetryScore: number;
  wealthZoneScore: number;
  charmScore: number;
  tensionScore: number;

  faceShape: FaceShapeType;
  faceRatioWH: number;
  jawToCheekRatio: number;
  foreheadToCheekRatio: number;
  samjeong: SamjeongRatio;
  expression: ExpressionType;
  eyebrowShape: EyebrowShapeType;
  eyeTilt: EyeTiltType;
  eyeTiltDeg: number;
  noseType: NoseType;

  capturedAt: string;
  snapshotDataUrl?: string;
  isDemo?: boolean;
  isNoScan?: boolean;
}

export type FiveElement = '목(木)' | '화(火)' | '토(土)' | '금(金)' | '수(水)';

export interface MyeongriDay {
  dateText: string;
  isoDate: string;
  yearGanji: string;
  dayGanji: string;
  dayStem: string;
  dayBranch: string;
  element: FiveElement;
  elementColor: string;
  elementKeyword: string;
  energySummary: string;
  daySeed: number;
}

export type GenderType = '남성' | '여성';

export interface UserProfile {
  name: string;
  gender: GenderType;
  birthDate: string; // YYYY-MM-DD
}

export type ThreePoisonId = 'greed' | 'anger' | 'delusion';

export interface LunarDayInfo {
  lunarMonth: number;
  lunarDay: number;
  isLeapMonth: boolean;
  lunarText: string;
  specialDayName: string | null;
  specialDayDesc: string | null;
  upcomingEventName: string;
  upcomingEventDday: number;
  upcomingEventDateText: string;
}

export interface MindStateBalance {
  primaryLabel: string;
  primaryPercent: number;
  secondaryLabel: string;
  secondaryPercent: number;
}

export interface ScriptureQuote {
  source: string;
  verse: string;
  commentary: string;
  hwadu: string;
}

export type DharmaCategoryId = 'connection' | 'workWealth' | 'mindBody';

export interface DharmaCategory {
  id: DharmaCategoryId;
  title: string;
  score: number;
  summary: string;
  detail: string;
}

export interface ThreePoisonCheck {
  id: ThreePoisonId;
  name: string;
  subtitle: string;
  intensity: number; // 20~85
  advice: string;
  preventionTip: string;
}

export interface BuddhistLucky {
  colorName: string;
  colorHex: string;
  obangsaekNote: string;
  item: string;
  direction: string;
  auspiciousTime: string;
  talismanPhrase: string;
  talismanSub: string;
}

export interface DharmaSajuSummary {
  birthDayGanji: string;
  birthElementLabel: string;
  supportElementLabel: string;
  sipshinName: string;
  harmonyLabel: string;
}

export interface DharmaResultData {
  user: UserProfile;
  zodiac: string;
  age: number;
  saju: DharmaSajuSummary;
  auraTitle: string;
  headline: string;
  subtitle: string;
  clarityScore: number; // 마음 맑기 지수 (0~100)
  mindBalance: MindStateBalance;
  overallReading: string;
  auraReading: string;
  auraHighlights: string[];
  scripture: ScriptureQuote;
  categories: DharmaCategory[];
  threePoison: ThreePoisonCheck;
  lucky: BuddhistLucky;
  meritMission: string;
  prayerText: string;
  recommendMeditation: boolean;
  lunar: LunarDayInfo;
  promptUsed: string;
  source: 'local-engine' | 'gemini-api';
  myeongri: MyeongriDay;
  metrics: FaceMetrics;
  scanMode: 'camera' | 'photo' | 'no-scan';
  lang: LanguageCode;
}

export interface ExtraMindZone {
  id: 'forehead' | 'eyes' | 'nose' | 'mouth';
  label: string;
  tag: string;
  score: number;
  reading: string;
}

export interface TimeFlowSlot {
  id: 'morning' | 'afternoon' | 'evening' | 'night';
  label: string;
  timeRange: string;
  score: number;
  isGolden: boolean;
  summary: string;
  detail: string;
}

export interface DailyPracticePoint {
  id: 'speech' | 'mind' | 'action';
  title: string;
  highlight: string;
  detail: string;
}

export interface ExtraDharmaData {
  lang: LanguageCode;
  mindZones: ExtraMindZone[];
  timeSlots: TimeFlowSlot[];
  goldenTimeLabel: string;
  connectionGuide: {
    goodZodiacs: string[];
    luckyDirection: string;
    connectionSummary: string;
    connectionTip: string;
  };
  practicePoints: DailyPracticePoint[];
  templeBonus: {
    templeFood: string;
    teaRecommendation: string;
    zenMotto: string;
  };
}

export interface PracticeProgress {
  completedDates: string[]; // YYYY-MM-DD list
  totalBeads: number;
  currentStreak: number;
  bestStreak: number;
  lastCompletedDate: string | null;
}

export interface AppSettings {
  engine: 'local' | 'gemini';
  geminiApiKey: string;
  geminiModel: string;
}
