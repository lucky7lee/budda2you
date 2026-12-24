import React, { useMemo, useState } from 'react';
import { BookOpen, Calendar, Moon, RefreshCw, HelpCircle } from 'lucide-react';
import { LanguageCode, LunarDayInfo, MyeongriDay } from '../types/dharma';
import { UI_TEXT } from '../lib/i18n';
import { I18N_SCRIPTURE_BANK, KO_SCRIPTURE_BANK } from '../lib/scriptureBank';
import { playSingingBowl } from '../lib/soundEngine';

interface CalendarHubViewProps {
  lang: LanguageCode;
  myeongri: MyeongriDay;
  lunar: LunarDayInfo;
}

const KEY_OBSERVANCES: Record<LanguageCode, { day: string; title: string; desc: string }[]> = {
  ko: [
    { day: '매달 음력 1일', title: '초하루 (새 달 기도)', desc: '한 달의 평안과 선업을 서원하며 마음을 맑게 정돈하는 날' },
    { day: '매달 음력 8일', title: '약사재일', desc: '몸과 마음의 치유와 가족의 건강을 기원하는 날' },
    { day: '매달 음력 15일', title: '보름', desc: '보름달처럼 둥근 자비심으로 감사를 회향하는 날' },
    { day: '매달 음력 18일', title: '지장재일', desc: '조상님과 모든 인연의 평안을 비는 따뜻한 배려의 날' },
    { day: '매달 음력 24일', title: '관음재일', desc: '세상의 소리에 귀 기울이는 관세음보살의 자비를 실천하는 날' },
    { day: '음력 4월 8일', title: '부처님 오신 날 (초파일)', desc: '온 세상에 지혜와 자비의 연등이 밝혀지는 불교 최대 명절' },
    { day: '음력 7월 15일', title: '백중 (우란분절)', desc: '조상님께 감사하고 보시(베풂)를 나누는 뜻깊은 명절' },
    { day: '음력 12월 8일', title: '성도재일', desc: '부처님께서 보리수 아래 깨달음을 이루신 날' },
  ],
  en: [
    { day: 'Lunar Day 1', title: 'New Moon Observance', desc: 'Set calm, fresh intentions for the new lunar month' },
    { day: 'Lunar Day 8', title: 'Medicine Buddha Day', desc: 'Dedicated to gentle healing of body and mind' },
    { day: 'Lunar Day 15', title: 'Full Moon Observance', desc: 'A bright day of gratitude, wholeness, and mindfulness' },
    { day: 'Lunar Day 24', title: 'Avalokiteshvara Day', desc: 'Honoring deep compassionate listening' },
    { day: 'Lunar 4/8', title: 'Buddha’s Birthday', desc: 'Lighting lanterns of wisdom and compassion' },
    { day: 'Lunar 7/15', title: 'Baekjung · Ullambana', desc: 'Gratitude and generosity honoring ancestors' },
  ],
  es: [
    { day: 'Día 1 lunar', title: 'Luna Nueva', desc: 'Inicio sereno para renovar propósitos de calma' },
    { day: 'Día 15 lunar', title: 'Luna Llena', desc: 'Día luminoso de gratitud y atención plena' },
    { day: '4/8 lunar', title: 'Nacimiento de Buda', desc: 'Celebración de luz, sabiduría y compasión' },
    { day: '7/15 lunar', title: 'Baekjung', desc: 'Día de gratitud y generosidad hacia los ancestros' },
  ],
  fr: [
    { day: '1er jour lunaire', title: 'Nouvelle Lune', desc: 'Nouveau cycle propice aux intentions paisibles' },
    { day: '15e jour lunaire', title: 'Pleine Lune', desc: 'Journée lumineuse de gratitude et de présence' },
    { day: '4/8 lunaire', title: 'Naissance du Bouddha', desc: 'Lanterne de sagesse et de bienveillance' },
    { day: '7/15 lunaire', title: 'Baekjung', desc: 'Gratitude et générosité envers nos aïeux' },
  ],
  ru: [
    { day: '1-й лунный день', title: 'Новолуние', desc: 'Светлое начало месяца для добрых намерений' },
    { day: '15-й лунный день', title: 'Полнолуние', desc: 'День благодарности и душевной полноты' },
    { day: '4/8 лун.', title: 'День рождения Будды', desc: 'Праздник мудрости и лотосовых фонарей' },
    { day: '7/15 лун.', title: 'Пэкчун', desc: 'День благодарности предкам и щедрости' },
  ],
};

export const CalendarHubView: React.FC<CalendarHubViewProps> = ({
  lang,
  myeongri,
  lunar,
}) => {
  const t = UI_TEXT[lang];

  const allScriptures = useMemo(() => {
    const bank = lang === 'ko' ? KO_SCRIPTURE_BANK : I18N_SCRIPTURE_BANK[lang];
    return [
      ...bank.radiant,
      ...bank.serene,
      ...bank.tense,
      ...bank.tired,
      ...bank.clear,
    ];
  }, [lang]);

  const [drawnIdx, setDrawnIdx] = useState<number>(() => myeongri.daySeed % allScriptures.length);
  const [hasDrawnOnce, setHasDrawnOnce] = useState(false);

  const activeScripture = allScriptures[drawnIdx % allScriptures.length];

  const handleDrawRandom = () => {
    playSingingBowl(3.8, 216);
    setHasDrawnOnce(true);
    setDrawnIdx((prev) => {
      let next = Math.floor(Math.random() * allScriptures.length);
      if (next === prev && allScriptures.length > 1) {
        next = (prev + 1) % allScriptures.length;
      }
      return next;
    });
  };

  return (
    <main className="sanctuary-home">
      <div style={{ padding: '2px 2px 0' }}>
        <h1
          style={{
            margin: '0 0 4px',
            fontFamily: 'var(--font-serif)',
            fontSize: 21,
            color: 'var(--cypress-deep)',
          }}
        >
          🌙 {t.calendarHubTitle}
        </h1>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {t.calendarHubSub}
        </p>
      </div>

      {/* 1. 오늘의 음력 · 절기 카드 */}
      <section className="sanctuary-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, color: 'var(--text-muted)' }}>
            <Moon size={14} color="#d4821a" />
            <span>{t.calendarTodayLabel}</span>
          </span>
          <span className="temple-date-seal">{myeongri.dateText}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--cypress-deep)' }}>
            {lunar.lunarText}
          </strong>
          {lunar.specialDayName && (
            <span className="tag-pill" style={{ background: 'rgba(198, 93, 59, 0.12)', borderColor: 'rgba(198, 93, 59, 0.3)', color: '#9c3d22' }}>
              🪷 {lunar.specialDayName}
            </span>
          )}
        </div>

        {lunar.specialDayDesc && (
          <p style={{ margin: 0, fontSize: 13.2, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
            {lunar.specialDayDesc}
          </p>
        )}

        <div className="golden-time-banner">
          <Calendar size={14} color="#9e5c0a" style={{ flexShrink: 0 }} />
          <span>
            {t.lunarUpcomingPrefix(
              lunar.upcomingEventName,
              lunar.upcomingEventDday,
              lunar.upcomingEventDateText
            )}
          </span>
        </div>
      </section>

      {/* 2. 마음이 머무는 한 줄 법구 뽑기 (108 법구 뱅크 연동) */}
      <section className="scripture-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <BookOpen size={16} color="#9e5c0a" />
            <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 15, color: 'var(--cypress-deep)' }}>
              {t.calendarDrawTitle}
            </strong>
          </div>
          <span className="tag-pill">{activeScripture.source}</span>
        </div>

        <div className="scripture-quote-box">
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-serif)',
              fontSize: 15.8,
              lineHeight: 1.66,
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}
          >
            “{activeScripture.verse}”
          </p>
        </div>

        <p style={{ margin: 0, fontSize: 13.2, lineHeight: 1.62, color: 'var(--text-secondary)' }}>
          {activeScripture.commentary}
        </p>

        <div className="hwadu-box">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.8, fontWeight: 700, color: 'var(--cypress-deep)' }}>
            <HelpCircle size={13} />
            <span>{t.hwaduLabel}</span>
          </span>
          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.55 }}>
            {activeScripture.hwadu}
          </strong>
        </div>

        <button type="button" className="btn-temple" onClick={handleDrawRandom}>
          <RefreshCw size={15} />
          <span>{hasDrawnOnce ? t.calendarDrawAgainBtn : t.calendarDrawBtn}</span>
        </button>
      </section>

      {/* 3. 주요 불교 재일 안내 리스트 */}
      <section className="hanji-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 15, color: 'var(--cypress-deep)' }}>
          🗓️ {t.calendarUpcomingTitle}
        </strong>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {KEY_OBSERVANCES[lang].map((item, idx) => (
            <div key={idx} className="extra-sub-box" style={{ gap: 3 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <strong style={{ fontSize: 13.5, color: 'var(--cypress-deep)' }}>{item.title}</strong>
                <span style={{ fontSize: 11.2, fontWeight: 700, color: 'var(--saffron-deep)' }}>{item.day}</span>
              </div>
              <span style={{ fontSize: 12.2, color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
