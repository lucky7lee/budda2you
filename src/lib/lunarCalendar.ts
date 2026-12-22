import { LanguageCode, LunarDayInfo } from '../types/dharma';

interface LunarYMD {
  month: number;
  day: number;
  isLeap: boolean;
}

/**
 * Intl Chinese Calendar API를 이용해 정확한 음력 월/일을 산출합니다.
 * (한국 음력과 동아시아 음력은 날짜가 동일하며, 구형 환경에서는 안전 근사식으로 폴백합니다.)
 */
function getLunarParts(date: Date): LunarYMD {
  try {
    const fmt = new Intl.DateTimeFormat('en-u-ca-chinese', {
      month: 'numeric',
      day: 'numeric',
    });
    const parts = fmt.formatToParts(date);
    const monthPart = parts.find((p) => p.type === 'month')?.value || '1';
    const dayPart = parts.find((p) => p.type === 'day')?.value || '1';

    const isLeap = /bis/i.test(monthPart);
    const monthNum = parseInt(monthPart.replace(/[^\d]/g, ''), 10) || 1;
    const dayNum = parseInt(dayPart.replace(/[^\d]/g, ''), 10) || 1;

    if (monthNum >= 1 && monthNum <= 12 && dayNum >= 1 && dayNum <= 30) {
      return { month: monthNum, day: dayNum, isLeap };
    }
  } catch {
    // Fallback below
  }

  // Fallback lunar synodic cycle approximation (reference: 2024-02-10 = Lunar 1/1)
  const synodic = 29.530588853;
  const refUtc = Date.UTC(2024, 1, 10);
  const curUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = (curUtc - refUtc) / 86_400_000;
  const cycles = Math.floor(diffDays / synodic);
  const dayInCycle = Math.floor(diffDays - cycles * synodic) + 1;
  const day = Math.max(1, Math.min(30, dayInCycle));
  const month = (((cycles % 12) + 12) % 12) + 1;
  return { month, day, isLeap: false };
}

interface BuddhistHolidayMeta {
  ko: { name: string; desc: string };
  en: { name: string; desc: string };
  es: { name: string; desc: string };
  fr: { name: string; desc: string };
  ru: { name: string; desc: string };
}

const MAJOR_HOLIDAYS: Record<string, BuddhistHolidayMeta> = {
  '2-8': {
    ko: {
      name: '출가재일 (음력 2월 8일)',
      desc: '부처님께서 세속의 번뇌를 내려놓고 깨달음의 길로 첫걸음을 내디딘 뜻깊은 날입니다.',
    },
    en: {
      name: 'Renunciation Day (Lunar 2/8)',
      desc: 'Commemorating the day the Buddha set out on the path toward awakening.',
    },
    es: {
      name: 'Día de la Renuncia (2/8 lunar)',
      desc: 'Conmemora el día en que Buda emprendió el camino hacia el despertar.',
    },
    fr: {
      name: 'Jour du Grand Départ (2/8 lunaire)',
      desc: 'Commémore le jour où le Bouddha s’engagea sur la voie de l’éveil.',
    },
    ru: {
      name: 'День Великого ухода (2/8 лун.)',
      desc: 'День, когда Будда вступил на путь поиска пробуждения.',
    },
  },
  '2-15': {
    ko: {
      name: '열반재일 (음력 2월 15일)',
      desc: '부처님께서 완전한 평온(열반)에 드신 날로, 삶의 무상함과 자비를 깊이 되새깁니다.',
    },
    en: {
      name: 'Parinirvana Day (Lunar 2/15)',
      desc: 'A quiet day to honor the Buddha’s final peace and reflect on compassion.',
    },
    es: {
      name: 'Día del Parinirvana (2/15 lunar)',
      desc: 'Un día sereno para honrar la paz final de Buda y cultivar la compasión.',
    },
    fr: {
      name: 'Jour du Parinirvana (2/15 lunaire)',
      desc: 'Une journée paisible dédiée à la sérénité ultime du Bouddha.',
    },
    ru: {
      name: 'День Паринирваны (2/15 лун.)',
      desc: 'Тихий день размышления о глубоком покое и сострадании.',
    },
  },
  '4-8': {
    ko: {
      name: '부처님 오신 날 · 초파일 (음력 4월 8일)',
      desc: '온 세상에 지혜와 자비의 등불이 켜진 날입니다. 마음의 연등을 밝혀 보세요.',
    },
    en: {
      name: 'Buddha’s Birthday (Lunar 4/8)',
      desc: 'A joyous day lighting lanterns of wisdom and compassion for all beings.',
    },
    es: {
      name: 'Nacimiento de Buda (4/8 lunar)',
      desc: 'Un día luminoso para encender linternas de sabiduría y compasión.',
    },
    fr: {
      name: 'Naissance du Bouddha (4/8 lunaire)',
      desc: 'Un jour lumineux pour allumer la lanterne de la sagesse et de la bienveillance.',
    },
    ru: {
      name: 'День рождения Будды (4/8 лун.)',
      desc: 'Светлый праздник мудрости, доброты и зажжённых лотосовых фонарей.',
    },
  },
  '7-15': {
    ko: {
      name: '백중 · 우란분절 (음력 7월 15일)',
      desc: '조상님과 모든 인연의 평안을 기원하며 베풂(보시)과 감사를 나누는 명절입니다.',
    },
    en: {
      name: 'Baekjung · Ullambana (Lunar 7/15)',
      desc: 'A sacred day of gratitude, generosity, and prayers for ancestors and loved ones.',
    },
    es: {
      name: 'Baekjung · Ullambana (7/15 lunar)',
      desc: 'Día sagrado de gratitud, generosidad y buenos deseos hacia los ancestros.',
    },
    fr: {
      name: 'Baekjung · Ullambana (7/15 lunaire)',
      desc: 'Jour de gratitude, de générosité et de recueillement envers nos aïeux.',
    },
    ru: {
      name: 'Пэкчун · Улламбана (7/15 лун.)',
      desc: 'День благодарности предкам, щедрости и добрых пожеланий всем живым.',
    },
  },
  '12-8': {
    ko: {
      name: '성도재일 (음력 12월 8일)',
      desc: '부처님께서 보리수 아래에서 깨달음을 이루신 날입니다. 오늘 내 안의 맑은 마음을 깨워 보세요.',
    },
    en: {
      name: 'Bodhi Day (Lunar 12/8)',
      desc: 'Celebrating the Buddha’s awakening beneath the Bodhi tree.',
    },
    es: {
      name: 'Día de Bodhi (12/8 lunar)',
      desc: 'Celebra el despertar de Buda bajo el árbol Bodhi.',
    },
    fr: {
      name: 'Jour de Bodhi (12/8 lunaire)',
      desc: 'Célèbre l’éveil du Bouddha sous l’arbre de la Bodhi.',
    },
    ru: {
      name: 'День Бодхи (12/8 лун.)',
      desc: 'Праздник пробуждения Будды под деревом Бодхи.',
    },
  },
};

const MONTHLY_JAEL_DAYS: Record<number, BuddhistHolidayMeta> = {
  1: {
    ko: {
      name: '초하루 (매달 음력 1일)',
      desc: '새 달의 첫날, 마음을 맑게 정돈하고 한 달의 평안과 선업을 서원하기 좋은 날입니다.',
    },
    en: {
      name: 'New Moon Observance (Lunar Day 1)',
      desc: 'A fresh lunar beginning—ideal for setting calm, compassionate intentions for the month.',
    },
    es: {
      name: 'Luna Nueva · Día 1 Lunar',
      desc: 'Un comienzo sereno ideal para renovar propósitos de calma y bondad.',
    },
    fr: {
      name: 'Nouvelle Lune · 1er jour lunaire',
      desc: 'Un nouveau cycle lunaire propice aux intentions paisibles et bienveillantes.',
    },
    ru: {
      name: 'Новолуние · 1-й лунный день',
      desc: 'Светлое начало лунного месяца — время для спокойных и добрых намерений.',
    },
  },
  8: {
    ko: {
      name: '약사재일 (매달 음력 8일)',
      desc: '몸과 마음의 치유를 기원하는 날입니다. 오늘만큼은 내 몸을 따뜻하게 돌보아 주세요.',
    },
    en: {
      name: 'Medicine Buddha Day (Lunar Day 8)',
      desc: 'Dedicated to healing of body and mind—take gentle care of your rest and health today.',
    },
    es: {
      name: 'Día del Buda de la Medicina (Día 8 lunar)',
      desc: 'Dedicado a la sanación del cuerpo y la mente; cuida tu descanso hoy.',
    },
    fr: {
      name: 'Jour du Bouddha de Médecine (8e jour lunaire)',
      desc: 'Dédié à l’apaisement du corps et de l’esprit — prenez soin de votre repos.',
    },
    ru: {
      name: 'День Будды Медицины (8-й лунный день)',
      desc: 'День исцеления тела и души — позаботьтесь сегодня о мягком отдыхе.',
    },
  },
  15: {
    ko: {
      name: '보름 (매달 음력 15일)',
      desc: '보름달처럼 둥글고 원만한 자비심을 채우며 감사 기도를 올리기 좋은 날입니다.',
    },
    en: {
      name: 'Full Moon Observance (Lunar Day 15)',
      desc: 'Like the full moon, a bright day for gratitude, wholeness, and gentle mindfulness.',
    },
    es: {
      name: 'Luna Llena · Día 15 Lunar',
      desc: 'Como la luna llena, un día luminoso para la gratitud y la atención plena.',
    },
    fr: {
      name: 'Pleine Lune · 15e jour lunaire',
      desc: 'À l’image de la pleine lune, un jour de gratitude et de présence apaisée.',
    },
    ru: {
      name: 'Полнолуние · 15-й лунный день',
      desc: 'Светлый день благодарности, душевной полноты и мягкой осознанности.',
    },
  },
  18: {
    ko: {
      name: '지장재일 (매달 음력 18일)',
      desc: '어려움 속에 있는 이들과 조상님의 평안을 빌며 따뜻한 배려를 실천하는 날입니다.',
    },
    en: {
      name: 'Ksitigarbha Day (Lunar Day 18)',
      desc: 'A day of gentle remembrance, warm patience, and quiet kindness to those in need.',
    },
    es: {
      name: 'Día de Ksitigarbha (Día 18 lunar)',
      desc: 'Un día de recuerdo amable, paciencia y ayuda silenciosa a quien lo necesita.',
    },
    fr: {
      name: 'Jour de Ksitigarbha (18e jour lunaire)',
      desc: 'Une journée de mémoire bienveillante, de patience et de douceur.',
    },
    ru: {
      name: 'День Кшитигарбхи (18-й лунный день)',
      desc: 'День тёплой памяти, терпения и тихой поддержки тех, кто рядом.',
    },
  },
  24: {
    ko: {
      name: '관음재일 (매달 음력 24일)',
      desc: '세상의 소리를 듣는 관세음보살의 자비를 본받아, 주변의 이야기에 귀 기울이기 좋은 날입니다.',
    },
    en: {
      name: 'Avalokiteshvara Day (Lunar Day 24)',
      desc: 'Honoring deep listening and compassion—lend a warm ear to someone close today.',
    },
    es: {
      name: 'Día de Avalokiteshvara (Día 24 lunar)',
      desc: 'Honra la escucha compasiva; presta un oído cálido a alguien cercano hoy.',
    },
    fr: {
      name: 'Jour d’Avalokiteshvara (24e jour lunaire)',
      desc: 'Célèbre l’écoute bienveillante : offrez aujourd’hui une attention chaleureuse.',
    },
    ru: {
      name: 'День Авалокитешвары (24-й лунный день)',
      desc: 'День глубокого сострадания и чуткого слушания близких людей.',
    },
  },
};

function formatLunarLabel(lunar: LunarYMD, lang: LanguageCode): string {
  const leapPrefix = lunar.isLeap
    ? lang === 'ko'
      ? '윤 '
      : lang === 'en'
      ? 'Leap '
      : lang === 'es'
      ? 'Bis. '
      : lang === 'fr'
      ? 'Bis. '
      : 'Вис. '
    : '';

  if (lang === 'ko') {
    return `음력 ${leapPrefix}${lunar.month}월 ${lunar.day}일`;
  }
  if (lang === 'en') {
    return `Lunar ${leapPrefix}${lunar.month}/${lunar.day}`;
  }
  if (lang === 'es') {
    return `Lunar ${leapPrefix}${lunar.day}/${lunar.month}`;
  }
  if (lang === 'fr') {
    return `Lunaire ${leapPrefix}${lunar.day}/${lunar.month}`;
  }
  return `Лун. ${leapPrefix}${lunar.day}.${lunar.month}`;
}

function getSpecialForLunar(lunar: LunarYMD, lang: LanguageCode): { name: string; desc: string } | null {
  const majorKey = `${lunar.month}-${lunar.day}`;
  if (!lunar.isLeap && MAJOR_HOLIDAYS[majorKey]) {
    return MAJOR_HOLIDAYS[majorKey][lang];
  }
  if (MONTHLY_JAEL_DAYS[lunar.day]) {
    return MONTHLY_JAEL_DAYS[lunar.day][lang];
  }
  return null;
}

export function getLunarDayInfo(date: Date = new Date(), lang: LanguageCode = 'ko'): LunarDayInfo {
  const todayLunar = getLunarParts(date);
  const special = getSpecialForLunar(todayLunar, lang);

  // 향후 35일 이내 가장 가까운 불교 재일/절기 탐색
  let upcomingName = MONTHLY_JAEL_DAYS[1][lang].name;
  let upcomingDday = 1;
  let upcomingDateText = '';

  for (let offset = 1; offset <= 35; offset++) {
    const probe = new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset);
    const probeLunar = getLunarParts(probe);
    const probeSpecial = getSpecialForLunar(probeLunar, lang);
    if (probeSpecial) {
      upcomingName = probeSpecial.name;
      upcomingDday = offset;
      const m = probe.getMonth() + 1;
      const d = probe.getDate();
      upcomingDateText = lang === 'ko' ? `양력 ${m}월 ${d}일` : `${m}/${d}`;
      break;
    }
  }

  return {
    lunarMonth: todayLunar.month,
    lunarDay: todayLunar.day,
    isLeapMonth: todayLunar.isLeap,
    lunarText: formatLunarLabel(todayLunar, lang),
    specialDayName: special ? special.name : null,
    specialDayDesc: special ? special.desc : null,
    upcomingEventName: upcomingName,
    upcomingEventDday: upcomingDday,
    upcomingEventDateText: upcomingDateText,
  };
}
