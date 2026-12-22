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
    '목(木)': { keyword: '새싹 같은 자비와 성장', summary: '보리수 새잎처럼 맑고 부드러운 생명력이 피어나는 날입니다.' },
    '화(火)': { keyword: '따뜻한 연등과 환희', summary: '법당의 은은한 등불처럼 온기가 퍼져 인연이 따뜻해지는 날입니다.' },
    '토(土)': { keyword: '고요한 대지와 평온', summary: '산사의 마당처럼 중심이 단단해져 흔들림 없이 머무르기 좋은 날입니다.' },
    '금(金)': { keyword: '맑은 지혜와 비움', summary: '군더더기 생각을 덜어내고 꼭 필요한 것만 또렷이 바라보는 날입니다.' },
    '수(水)': { keyword: '유연한 순리와 흘려보냄', summary: '계곡물처럼 막힘없이 흘려보내며 마음을 넓게 쓰기 좋은 날입니다.' },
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

export interface UserBirthInfo {
  zodiac: string;
  zodiacIdx: number;
  age: number;
  formatted: string;
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  dayElement: FiveElement;
  supportElement: FiveElement;
}

const ELEMENT_ORDER: Record<FiveElement, number> = {
  '목(木)': 0,
  '화(火)': 1,
  '토(土)': 2,
  '금(金)': 3,
  '수(水)': 4,
};
const ORDER_TO_ELEMENT: FiveElement[] = ['목(木)', '화(火)', '토(土)', '금(金)', '수(水)'];

export function getUserBirthInfo(
  birthDateStr: string,
  todayDate: Date = new Date(),
  lang: LanguageCode = 'ko'
): UserBirthInfo {
  if (!birthDateStr) {
    return {
      zodiac: ZODIAC_I18N[lang][7],
      zodiacIdx: 7,
      age: 30,
      formatted: '1995-01-01',
      birthYear: 1995,
      birthMonth: 1,
      birthDay: 1,
      dayElement: '목(木)',
      supportElement: '수(水)',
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

  const birthDayIndex = getDayGanjiIndex(y, m, d);
  const dayElement = HEAVENLY_STEMS[birthDayIndex % 10].element;
  const supportElement = ORDER_TO_ELEMENT[(ELEMENT_ORDER[dayElement] + 4) % 5];

  const formatted =
    lang === 'ko'
      ? `${y}년 ${m}월 ${d}일생`
      : `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  return {
    zodiac,
    zodiacIdx,
    age,
    formatted,
    birthYear: y,
    birthMonth: m,
    birthDay: d,
    dayElement,
    supportElement,
  };
}
