import { FiveElement, LanguageCode, MyeongriDay } from '../types/dharma';
import { ELEMENT_NAME_I18N } from './i18n';

export const HEAVENLY_STEMS = [
  { kr: '갑', colorKr: '푸른', element: '목(木)' as FiveElement, color: '#2d6a5b', yinYang: '양' },
  { kr: '을', colorKr: '연두빛', element: '목(木)' as FiveElement, color: '#40826d', yinYang: '음' },
  { kr: '병', colorKr: '붉은', element: '화(火)' as FiveElement, color: '#b8533f', yinYang: '양' },
  { kr: '정', colorKr: '노을빛', element: '화(火)' as FiveElement, color: '#c46a52', yinYang: '음' },
  { kr: '무', colorKr: '황금빛', element: '토(土)' as FiveElement, color: '#b8872d', yinYang: '양' },
  { kr: '기', colorKr: '따스한 흙빛', element: '토(土)' as FiveElement, color: '#9c7838', yinYang: '음' },
  { kr: '경', colorKr: '한지빛', element: '금(金)' as FiveElement, color: '#7d7469', yinYang: '양' },
  { kr: '신', colorKr: '은빛', element: '금(金)' as FiveElement, color: '#8f867b', yinYang: '음' },
  { kr: '임', colorKr: '깊은 물빛', element: '수(水)' as FiveElement, color: '#3b647d', yinYang: '양' },
  { kr: '계', colorKr: '맑은 샘빛', element: '수(水)' as FiveElement, color: '#4c7b96', yinYang: '음' },
];

export const EARTHLY_BRANCHES = [
  { kr: '자', animalKr: '쥐', animalIdx: 4, element: '수(水)' as FiveElement },
  { kr: '축', animalKr: '소', animalIdx: 5, element: '토(土)' as FiveElement },
  { kr: '인', animalKr: '호랑이', animalIdx: 6, element: '목(木)' as FiveElement },
  { kr: '묘', animalKr: '토끼', animalIdx: 7, element: '목(木)' as FiveElement },
  { kr: '진', animalKr: '용', animalIdx: 8, element: '토(土)' as FiveElement },
  { kr: '사', animalKr: '뱀', animalIdx: 9, element: '화(火)' as FiveElement },
  { kr: '오', animalKr: '말', animalIdx: 10, element: '화(火)' as FiveElement },
  { kr: '미', animalKr: '양', animalIdx: 11, element: '토(土)' as FiveElement },
  { kr: '신', animalKr: '원숭이', animalIdx: 0, element: '금(金)' as FiveElement },
  { kr: '유', animalKr: '닭', animalIdx: 1, element: '금(金)' as FiveElement },
  { kr: '술', animalKr: '개', animalIdx: 2, element: '토(土)' as FiveElement },
  { kr: '해', animalKr: '돼지', animalIdx: 3, element: '수(水)' as FiveElement },
];

const WEEKDAYS_I18N: Record<LanguageCode, string[]> = {
  ko: ['일', '월', '화', '수', '목', '금', '토'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  es: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
  fr: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
  ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
};

const MONTHS_SHORT: Record<LanguageCode, string[]> = {
  ko: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  ru: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
};

export const ZODIAC_I18N: Record<LanguageCode, string[]> = {
  ko: ['원숭이띠', '닭띠', '개띠', '돼지띠', '쥐띠', '소띠', '호랑이띠', '토끼띠', '용띠', '뱀띠', '말띠', '양띠'],
  en: ['Monkey', 'Rooster', 'Dog', 'Pig', 'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat'],
  es: ['Mono', 'Gallo', 'Perro', 'Cerdo', 'Rata', 'Buey', 'Tigre', 'Conejo', 'Dragón', 'Serpiente', 'Caballo', 'Cabra'],
  fr: ['Singe', 'Coq', 'Chien', 'Cochon', 'Rat', 'Bœuf', 'Tigre', 'Lapin', 'Dragon', 'Serpent', 'Cheval', 'Chèvre'],
  ru: ['Обезьяна', 'Петух', 'Собака', 'Свинья', 'Крыса', 'Бык', 'Тигр', 'Кролик', 'Дракон', 'Змея', 'Лошадь', 'Коза'],
};

const ELEMENT_META_I18N: Record<
  LanguageCode,
  Record<FiveElement, { keyword: string; summary: string }>
> = {
  ko: {
    '목(木)': { keyword: '새싹 같은 자비와 성장', summary: '보리수 새잎처럼 맑고 부드러운 생명력이 피어나 새로운 선연을 맺기 좋은 날입니다.' },
    '화(火)': { keyword: '따뜻한 연등과 환희', summary: '법당의 은은한 연등처럼 온기가 퍼져 만나는 인연마다 마음이 밝아지는 날입니다.' },
    '토(土)': { keyword: '고요한 대지와 평온', summary: '산사의 넓은 마당처럼 중심이 단단해져 흔들림 없이 실속을 쌓기 좋은 날입니다.' },
    '금(金)': { keyword: '맑은 지혜와 비움', summary: '군더더기 생각을 덜어내고 꼭 필요한 것만 또렷이 분별해 결실을 맺는 날입니다.' },
    '수(水)': { keyword: '유연한 순리와 흘려보냄', summary: '맑은 계곡물처럼 막힌 곳을 부드럽게 돌아가며 지혜롭게 복덕을 키우는 날입니다.' },
  },
  en: {
    '목(木)': { keyword: 'Gentle Growth', summary: 'Fresh, compassionate energy rises softly like young Bodhi leaves.' },
    '화(火)': { keyword: 'Warm Lantern Light', summary: 'Kind warmth radiates naturally, brightening every encounter.' },
    '토(土)': { keyword: 'Grounded Peace', summary: 'Steady earth energy anchors your mind in quiet calm.' },
    '금(金)': { keyword: 'Clear Letting Go', summary: 'Crisp clarity helps release clutter and focus on what truly matters.' },
    '수(水)': { keyword: 'Flowing Wisdom', summary: 'Like a clear mountain stream, gentle flexibility eases every step.' },
  },
  es: {
    '목(木)': { keyword: 'Crecimiento Sereno', summary: 'Una energía amable y nueva florece con suavidad.' },
    '화(火)': { keyword: 'Luz Cálida', summary: 'La calidez interior ilumina tus encuentros del día.' },
    '토(土)': { keyword: 'Paz Firme', summary: 'La estabilidad serena te ayuda a mantener tu centro.' },
    '금(金)': { keyword: 'Claridad y Soltar', summary: 'Soltar lo innecesario aporta ligereza y lucidez.' },
    '수(水)': { keyword: 'Sabiduría Fluida', summary: 'Como el agua clara, fluir con calma abre el camino.' },
  },
  fr: {
    '목(木)': { keyword: 'Élan Bienveillant', summary: 'Une énergie neuve et douce s’éveille en vous.' },
    '화(火)': { keyword: 'Lumière Chaleureuse', summary: 'Une douce chaleur éclaire vos liens aujourd’hui.' },
    '토(土)': { keyword: 'Ancrage Paisible', summary: 'La sérénité de la terre stabilise votre cœur.' },
    '금(金)': { keyword: 'Clarté & Lâcher-prise', summary: 'Alléger l’esprit fait apparaître l’essentiel.' },
    '수(水)': { keyword: 'Sagesse Fluide', summary: 'Comme une source claire, la souplesse apaise chaque pas.' },
  },
  ru: {
    '목(木)': { keyword: 'Мягкий рост', summary: 'Свежая и добрая энергия расцветает спокойно и естественно.' },
    '화(火)': { keyword: 'Тёплый свет', summary: 'Душевное тепло делает сегодняшние встречи особенно светлыми.' },
    '토(土)': { keyword: 'Спокойная опора', summary: 'Устойчивый ритм помогает сохранить внутреннее равновесие.' },
    '금(金)': { keyword: 'Ясность и лёгкость', summary: 'Отпустив лишнее, вы увидите главное спокойно и чётко.' },
    '수(水)': { keyword: 'Мудрое течение', summary: 'Подобно горному ручью, мягкая гибкость бережно ведёт вперёд.' },
  },
};

export type AgeGroup = '10대' | '20대' | '30대' | '40대' | '50대' | '60대이상';
export type HarmonyType = '대길합' | '상생' | '상극조율' | '충돌주의' | '원만평탄';

export type SipshinKey =
  | 'bigyeon'
  | 'geopjae'
  | 'siksin'
  | 'sanggwan'
  | 'pyeonjae'
  | 'jeongjae'
  | 'pyeongwan'
  | 'jeonggwan'
  | 'pyeonin'
  | 'jeongin';

export interface UserBirthInfo {
  zodiac: string;
  zodiacIdx: number;
  age: number;
  ageGroup: AgeGroup;
  formatted: string;
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  dayGanji: string;
  dayElement: FiveElement;
  monthElement: FiveElement; // 절기 월주 오행 (타고난 계절 기운)
  supportElement: FiveElement; // 내 일간을 가장 잘 돕는 용신 오행
  hasHeavenlyUnion: boolean; // 정통 천간합
  hasBranchSixHarmony: boolean; // 정통 지지 육합
  hasBranchThreeHarmony: boolean; // 정통 지지 삼합
  hasBranchClash: boolean; // 정통 지지 육충
  relationWithToday: {
    sipshinKey: SipshinKey;
    sipshin: string; // 불교적으로 순화한 오늘의 십신 인연 기운명
    sipshinDesc: string;
    harmonyType: HarmonyType;
    harmonyLabel: string;
  };
}

const ELEMENT_ORDER: Record<FiveElement, number> = {
  '목(木)': 0,
  '화(火)': 1,
  '토(土)': 2,
  '금(金)': 3,
  '수(水)': 4,
};
const ORDER_TO_ELEMENT: FiveElement[] = ['목(木)', '화(火)', '토(土)', '금(金)', '수(水)'];

// 정통 명리 십신(十神)을 불교적 지혜와 일상어로 순화한 해석
const DHARMA_SIPSHIN_I18N: Record<LanguageCode, Record<SipshinKey, { name: string; desc: string }>> = {
  ko: {
    bigyeon: {
      name: '도반과 함께하는 자립 기운',
      desc: '나와 뜻이 통하는 도반(좋은 벗)의 응원이 따르고, 내 안의 중심이 단단히 서는 흐름입니다.',
    },
    geopjae: {
      name: '정진과 돌파의 용맹 기운',
      desc: '선한 경쟁심과 흔들리지 않는 정진(꾸준한 노력)으로 막힌 일을 시원하게 열어가는 흐름입니다.',
    },
    siksin: {
      name: '복덕과 베풂의 풍요 기운',
      desc: '마음의 여유와 반짝이는 지혜가 샘솟아, 나누면 나눌수록 복이 넉넉히 돌아오는 흐름입니다.',
    },
    sanggwan: {
      name: '맑은 언변과 재치의 기운',
      desc: '부드러운 말씨와 남다른 감각이 돋보여, 따뜻한 말 한마디로 좋은 인연을 모으는 흐름입니다.',
    },
    pyeonjae: {
      name: '뜻밖의 복연과 기회의 기운',
      desc: '기대하지 않았던 자리에서 반가운 소식이나 실속 있는 기회가 자연스레 열리는 흐름입니다.',
    },
    jeongjae: {
      name: '정직한 공덕이 맺히는 결실 기운',
      desc: '그동안 묵묵히 쌓아온 성실함과 정성이 든든하고 분명한 복덕으로 돌아오는 흐름입니다.',
    },
    pyeongwan: {
      name: '단단한 결단과 수행의 기운',
      desc: '복잡하게 얽힌 일도 흔들리지 않는 집중력과 지혜로운 판단으로 단번에 정리하는 흐름입니다.',
    },
    jeonggwan: {
      name: '신뢰와 덕망이 높아지는 기운',
      desc: '바른 마음가짐과 예의가 주변에 두터운 믿음을 주어, 이름값과 평판이 맑게 빛나는 흐름입니다.',
    },
    pyeonin: {
      name: '깊은 통찰과 직관의 기운',
      desc: '고요히 마음을 들여다볼수록 남들이 보지 못한 지혜로운 해법이 또렷이 떠오르는 흐름입니다.',
    },
    jeongin: {
      name: '귀인의 자비와 배움의 기운',
      desc: '어른이나 스승 같은 고마운 인연의 도움과 깨달음이 찾아와 마음이 편안해지는 흐름입니다.',
    },
  },
  en: {
    bigyeon: { name: 'Kindred Fellowship', desc: 'Steady inner grounding alongside warm, like-minded companions.' },
    geopjae: { name: 'Courageous Diligence', desc: 'Focused perseverance gently clears stubborn obstacles.' },
    siksin: { name: 'Abundant Generosity', desc: 'Creative ease and quiet gratitude multiply your blessings.' },
    sanggwan: { name: 'Graceful Expression', desc: 'Kind, insightful words brighten hearts and open doors.' },
    pyeonjae: { name: 'Unexpected Grace', desc: 'Fresh opportunities appear where you least expect them.' },
    jeongjae: { name: 'Honest Harvest', desc: 'Patient, honest effort ripens into reliable rewards.' },
    pyeongwan: { name: 'Calm Resolve', desc: 'Clear discernment cuts cleanly through complexity.' },
    jeonggwan: { name: 'Trust & Virtue', desc: 'Integrity and gentle respect earn lasting trust today.' },
    pyeonin: { name: 'Quiet Insight', desc: 'Stillness reveals subtle, wise solutions effortlessly.' },
    jeongin: { name: 'Compassionate Guidance', desc: 'Warm mentorship, learning, and deep peace surround you.' },
  },
  es: {
    bigyeon: { name: 'Compañerismo Firme', desc: 'Confianza serena y buenos aliados en tu camino.' },
    geopjae: { name: 'Constancia Valiente', desc: 'Tu perseverancia suave abre puertas difíciles.' },
    siksin: { name: 'Abundancia Amable', desc: 'Creatividad serena y gratitud que multiplican el bienestar.' },
    sanggwan: { name: 'Palabra Luminosa', desc: 'Tus palabras cálidas crean afinidad y armonía.' },
    pyeonjae: { name: 'Gracia Inesperada', desc: 'Surgen oportunidades gratas con naturalidad.' },
    jeongjae: { name: 'Cosecha Honesta', desc: 'Tu esfuerzo constante rinde frutos claros y estables.' },
    pyeongwan: { name: 'Determinación Serena', desc: 'Claridad firme para resolver lo complejo con calma.' },
    jeonggwan: { name: 'Confianza y Virtud', desc: 'Tu rectitud atrae respeto y aprecio sincero.' },
    pyeonin: { name: 'Intuición Clara', desc: 'En el silencio interior surge la mejor respuesta.' },
    jeongin: { name: 'Guía Compasiva', desc: 'Apoyo cálido, aprendizaje y sosiego interior.' },
  },
  fr: {
    bigyeon: { name: 'Fraternité Sereine', desc: 'Ancrage solide et soutiens bienveillants autour de vous.' },
    geopjae: { name: 'Persévérance Douce', desc: 'Votre constance calme dénoue les situations complexes.' },
    siksin: { name: 'Générosité Féconde', desc: 'Créativité paisible et gratitude ouvrent l’abondance.' },
    sanggwan: { name: 'Parole Bienveillante', desc: 'Votre justesse de ton attire sympathie et clarté.' },
    pyeonjae: { name: 'Ouverture Inattendue', desc: 'De belles occasions se présentent avec fluidité.' },
    jeongjae: { name: 'Récolte Juste', desc: 'Vos efforts sincères portent des fruits durables.' },
    pyeongwan: { name: 'Résolution Calme', desc: 'Un discernement clair tranche sans précipitation.' },
    jeonggwan: { name: 'Estime & Droiture', desc: 'Votre sincérité inspire une confiance profonde.' },
    pyeonin: { name: 'Intuition Limpide', desc: 'Le calme intérieur révèle des solutions subtiles.' },
    jeongin: { name: 'Soutien Sage', desc: 'Conseils précieux, apprentissage et paix du cœur.' },
  },
  ru: {
    bigyeon: { name: 'Опора единомышленников', desc: 'Спокойная уверенность и поддержка близких по духу людей.' },
    geopjae: { name: 'Смелое усердие', desc: 'Тихая настойчивость мягко преодолевает любые преграды.' },
    siksin: { name: 'Щедрое изобилие', desc: 'Творческая лёгкость и благодарность приносят добрые плоды.' },
    sanggwan: { name: 'Тёплое слово', desc: 'Искренняя речь и чуткость привлекают добрые встречи.' },
    pyeonjae: { name: 'Неожиданная удача', desc: 'Светлые возможности открываются самым естественным образом.' },
    jeongjae: { name: 'Честный урожай', desc: 'Терпеливый труд приносит надёжный и ясный результат.' },
    pyeongwan: { name: 'Спокойная решимость', desc: 'Ясный ум помогает без суеты разобраться со сложным.' },
    jeonggwan: { name: 'Доверие и достоинство', desc: 'Честность и уважение приносят заслуженное признание.' },
    pyeonin: { name: 'Тихая проницательность', desc: 'В спокойствии легко находится тонкое верное решение.' },
    jeongin: { name: 'Мудрая поддержка', desc: 'Добрые наставники, полезные знания и душевный покой.' },
  },
};

const HARMONY_I18N: Record<LanguageCode, Record<HarmonyType, string>> = {
  ko: {
    대길합: '귀한 선연이 맞닿는 대길합의 날',
    상생: '기운이 서로를 북돋우는 상생의 날',
    상극조율: '마음의 균형을 다듬는 조율의 날',
    충돌주의: '잠시 멈추어 숨 고르는 전환의 날',
    원만평탄: '잔잔한 연못처럼 원만한 평온의 날',
  },
  en: {
    대길합: 'Grand Karmic Harmony',
    상생: 'Nurturing Synergy Flow',
    상극조율: 'Mindful Balancing Day',
    충돌주의: 'Gentle Pause & Renewal',
    원만평탄: 'Smooth Serene Flow',
  },
  es: {
    대길합: 'Gran Armonía',
    상생: 'Flujo de Sinergia',
    상극조율: 'Equilibrio Consciente',
    충돌주의: 'Pausa y Renovación',
    원만평탄: 'Flujo Sereno',
  },
  fr: {
    대길합: 'Grande Harmonie',
    상생: 'Synergie Bienveillante',
    상극조율: 'Équilibre Attentif',
    충돌주의: 'Pause & Renouveau',
    원만평탄: 'Flux Paisible',
  },
  ru: {
    대길합: 'Великая гармония',
    상생: 'Поток взаимной поддержки',
    상극조율: 'День мягкого баланса',
    충돌주의: 'Пауза и обновление',
    원만평탄: 'Ровный тихий поток',
  },
};

export function formatDateText(date: Date, lang: LanguageCode): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = WEEKDAYS_I18N[lang][date.getDay()];

  if (lang === 'ko') return `${year}년 ${month}월 ${day}일 (${weekday})`;
  const mName = MONTHS_SHORT[lang][month - 1];
  if (lang === 'en') return `${mName} ${day}, ${year} (${weekday})`;
  return `${day} ${mName} ${year} (${weekday})`;
}

function formatFriendlyDayPillar(stemIdx: number, branchIdx: number, lang: LanguageCode): string {
  const stem = HEAVENLY_STEMS[stemIdx];
  const branch = EARTHLY_BRANCHES[branchIdx];
  if (lang === 'ko') return `${stem.colorKr} ${branch.animalKr}의 날`;
  const elem = ELEMENT_NAME_I18N[lang][stem.element];
  const animal = ZODIAC_I18N[lang][branch.animalIdx];
  if (lang === 'en') return `${elem} ${animal}`;
  if (lang === 'es' || lang === 'fr') return `${animal} · ${elem}`;
  return `${elem} · ${animal}`;
}

function getSolarMonthOrder(month: number, day: number): number {
  const cutoffs = [6, 4, 6, 5, 6, 6, 7, 8, 8, 8, 7, 7];
  const mIdx = month - 1;
  let solarMonth = day >= cutoffs[mIdx] ? month : month - 1;
  if (solarMonth <= 0) solarMonth = 12;
  return (solarMonth + 10) % 12;
}

function getSajuYear(year: number, month: number, day: number): number {
  if (month < 2 || (month === 2 && day < 4)) return year - 1;
  return year;
}

function getDayGanjiIndex(year: number, month: number, day: number): number {
  const refUtc = Date.UTC(1900, 0, 1);
  const targetUtc = Date.UTC(year, month - 1, day);
  const diffDays = Math.floor((targetUtc - refUtc) / 86_400_000);
  return (((10 + diffDays) % 60) + 60) % 60;
}

function isBranchSixHarmony(a: number, b: number): boolean {
  const pairs: [number, number][] = [
    [0, 1],
    [2, 11],
    [3, 10],
    [4, 9],
    [5, 8],
    [6, 7],
  ];
  return pairs.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
}

function isBranchThreeHarmony(a: number, b: number): boolean {
  if (a === b) return false;
  const groups = [
    [8, 0, 4],
    [11, 3, 7],
    [2, 6, 10],
    [5, 9, 1],
  ];
  return groups.some((g) => g.includes(a) && g.includes(b));
}

function isHeavenlyStemUnion(a: number, b: number): boolean {
  return Math.abs(a - b) === 5;
}

function isBranchClash(a: number, b: number): boolean {
  return (a + 6) % 12 === b;
}

function calculateSipshin(
  myElement: FiveElement,
  myStemIdx: number,
  todayElement: FiveElement,
  todayStemIdx: number,
  lang: LanguageCode
): { key: SipshinKey; name: string; desc: string } {
  const me = ELEMENT_ORDER[myElement];
  const target = ELEMENT_ORDER[todayElement];
  const sameYinYang = myStemIdx % 2 === todayStemIdx % 2;
  const diff = (target - me + 5) % 5;

  let key: SipshinKey;
  if (diff === 0) key = sameYinYang ? 'bigyeon' : 'geopjae';
  else if (diff === 1) key = sameYinYang ? 'siksin' : 'sanggwan';
  else if (diff === 2) key = sameYinYang ? 'pyeonjae' : 'jeongjae';
  else if (diff === 3) key = sameYinYang ? 'pyeongwan' : 'jeonggwan';
  else key = sameYinYang ? 'pyeonin' : 'jeongin';

  return { key, ...DHARMA_SIPSHIN_I18N[lang][key] };
}

export function getMyeongriDay(date: Date = new Date(), lang: LanguageCode = 'ko'): MyeongriDay {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const dayIndex = getDayGanjiIndex(year, month, day);
  const dayStemIdx = dayIndex % 10;
  const dayBranchIdx = dayIndex % 12;
  const dayStemObj = HEAVENLY_STEMS[dayStemIdx];
  const dayBranchObj = EARTHLY_BRANCHES[dayBranchIdx];

  const sajuYear = getSajuYear(year, month, day);
  const yearIndex = (((sajuYear - 4) % 60) + 60) % 60;
  const yearStemObj = HEAVENLY_STEMS[yearIndex % 10];
  const yearBranchObj = EARTHLY_BRANCHES[yearIndex % 12];

  const meta = ELEMENT_META_I18N[lang][dayStemObj.element];
  const isoDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  return {
    dateText: formatDateText(date, lang),
    isoDate,
    yearGanji:
      lang === 'ko'
        ? `${yearStemObj.colorKr} ${yearBranchObj.animalKr}의 해`
        : `${ELEMENT_NAME_I18N[lang][yearStemObj.element]} ${ZODIAC_I18N[lang][yearBranchObj.animalIdx]}`,
    dayGanji: formatFriendlyDayPillar(dayStemIdx, dayBranchIdx, lang),
    dayStem: dayStemObj.kr,
    dayBranch: dayBranchObj.kr,
    element: dayStemObj.element,
    elementColor: dayStemObj.color,
    elementKeyword: meta.keyword,
    energySummary: meta.summary,
    daySeed: year * 10000 + month * 100 + day,
  };
}

export function getUserBirthInfo(
  birthDateStr: string,
  todayDate: Date = new Date(),
  lang: LanguageCode = 'ko'
): UserBirthInfo {
  if (!birthDateStr) {
    const fallback = DHARMA_SIPSHIN_I18N[lang].siksin;
    return {
      zodiac: ZODIAC_I18N[lang][7],
      zodiacIdx: 7,
      age: 30,
      ageGroup: '30대',
      formatted: '1995-01-01',
      birthYear: 1995,
      birthMonth: 1,
      birthDay: 1,
      dayGanji: formatFriendlyDayPillar(0, 0, lang),
      dayElement: '목(木)',
      monthElement: '목(木)',
      supportElement: '수(水)',
      hasHeavenlyUnion: false,
      hasBranchSixHarmony: false,
      hasBranchThreeHarmony: false,
      hasBranchClash: false,
      relationWithToday: {
        sipshinKey: 'siksin',
        sipshin: fallback.name,
        sipshinDesc: fallback.desc,
        harmonyType: '상생',
        harmonyLabel: HARMONY_I18N[lang]['상생'],
      },
    };
  }

  const [y, m, d] = birthDateStr.split('-').map(Number);
  const sajuBirthYear = getSajuYear(y, m, d);
  const zodiacIdx = ((sajuBirthYear % 12) + 12) % 12;
  const zodiac = ZODIAC_I18N[lang][zodiacIdx];

  let age = todayDate.getFullYear() - y;
  const mDiff = todayDate.getMonth() + 1 - m;
  if (mDiff < 0 || (mDiff === 0 && todayDate.getDate() < d)) age--;
  age = Math.max(0, age);

  let ageGroup: AgeGroup = '30대';
  if (age < 20) ageGroup = '10대';
  else if (age < 30) ageGroup = '20대';
  else if (age < 40) ageGroup = '30대';
  else if (age < 50) ageGroup = '40대';
  else if (age < 60) ageGroup = '50대';
  else ageGroup = '60대이상';

  // 출생 일주 (정통 60갑자)
  const birthDayIndex = getDayGanjiIndex(y, m, d);
  const birthDayStemIdx = birthDayIndex % 10;
  const birthDayBranchIdx = birthDayIndex % 12;
  const dayElement = HEAVENLY_STEMS[birthDayStemIdx].element;
  const dayGanji = formatFriendlyDayPillar(birthDayStemIdx, birthDayBranchIdx, lang);

  // 절기 월주 오행 (타고난 계절 기운)
  const solarMonthOrder = getSolarMonthOrder(m, d);
  const monthBranchIdx = (2 + solarMonthOrder) % 12;
  const monthElement = EARTHLY_BRANCHES[monthBranchIdx].element;

  // 나를 돕는 오행(인성 근사 용신)
  const supportElement = ORDER_TO_ELEMENT[(ELEMENT_ORDER[dayElement] + 4) % 5];

  // 오늘 일진과의 합충·십신
  const todayDayIndex = getDayGanjiIndex(
    todayDate.getFullYear(),
    todayDate.getMonth() + 1,
    todayDate.getDate()
  );
  const todayStemIdx = todayDayIndex % 10;
  const todayBranchIdx = todayDayIndex % 12;
  const todayStemObj = HEAVENLY_STEMS[todayStemIdx];

  const sipshinInfo = calculateSipshin(
    dayElement,
    birthDayStemIdx,
    todayStemObj.element,
    todayStemIdx,
    lang
  );

  const hasHeavenlyUnion = isHeavenlyStemUnion(birthDayStemIdx, todayStemIdx);
  const hasBranchSixHarmony = isBranchSixHarmony(birthDayBranchIdx, todayBranchIdx);
  const hasBranchThreeHarmony = isBranchThreeHarmony(birthDayBranchIdx, todayBranchIdx);
  const hasBranchClash = isBranchClash(birthDayBranchIdx, todayBranchIdx);

  const elemDiff = (ELEMENT_ORDER[todayStemObj.element] - ELEMENT_ORDER[dayElement] + 5) % 5;

  let harmonyType: HarmonyType;
  if (hasHeavenlyUnion || hasBranchSixHarmony || hasBranchThreeHarmony) {
    harmonyType = '대길합';
  } else if (hasBranchClash) {
    harmonyType = '충돌주의';
  } else if (elemDiff === 4 || elemDiff === 1) {
    harmonyType = '상생';
  } else if (elemDiff === 0) {
    harmonyType = '원만평탄';
  } else {
    harmonyType = '상극조율';
  }

  const formatted =
    lang === 'ko'
      ? `${y}년 ${m}월 ${d}일생`
      : `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  return {
    zodiac,
    zodiacIdx,
    age,
    ageGroup,
    formatted,
    birthYear: y,
    birthMonth: m,
    birthDay: d,
    dayGanji,
    dayElement,
    monthElement,
    supportElement,
    hasHeavenlyUnion,
    hasBranchSixHarmony,
    hasBranchThreeHarmony,
    hasBranchClash,
    relationWithToday: {
      sipshinKey: sipshinInfo.key,
      sipshin: sipshinInfo.name,
      sipshinDesc: sipshinInfo.desc,
      harmonyType,
      harmonyLabel: HARMONY_I18N[lang][harmonyType],
    },
  };
}
