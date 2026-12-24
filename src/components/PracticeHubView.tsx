import React from 'react';
import { Sparkles } from 'lucide-react';
import { LanguageCode, LunarDayInfo, PracticeProgress } from '../types/dharma';
import { UI_TEXT } from '../lib/i18n';
import { getLotusStage } from '../lib/practiceStorage';
import { playMoktak } from '../lib/soundEngine';
import { MeditationPlayer } from './MeditationPlayer';
import { PRAYER_COMBO_I18N, PRAYER_COMBO_KO } from '../lib/dharmaKnowledgeBank';

interface PracticeHubViewProps {
  lang: LanguageCode;
  lunar: LunarDayInfo;
  practice: PracticeProgress;
  onRollBead: () => void;
}

export const PracticeHubView: React.FC<PracticeHubViewProps> = ({
  lang,
  lunar,
  practice,
  onRollBead,
}) => {
  const t = UI_TEXT[lang];
  const lotus = getLotusStage(practice.totalBeads);
  const lotusName = t.lotusStageNames[lotus.stage - 1] || t.lotusStageNames[0];

  const cycleCount = practice.totalBeads % 108;
  const completed108Rounds = Math.floor(practice.totalBeads / 108);
  const visibleBeadsCount = 12;
  const filledInMini =
    practice.totalBeads === 0 ? 0 : ((practice.totalBeads - 1) % visibleBeadsCount) + 1;

  const dailyPrayer =
    lang === 'ko'
      ? `${PRAYER_COMBO_KO.openings[lunar.lunarDay % PRAYER_COMBO_KO.openings.length]} ${PRAYER_COMBO_KO.middles[lunar.lunarMonth % PRAYER_COMBO_KO.middles.length]} ${PRAYER_COMBO_KO.closings[(lunar.lunarDay + lunar.lunarMonth) % PRAYER_COMBO_KO.closings.length]}`
      : PRAYER_COMBO_I18N[lang][lunar.lunarDay % PRAYER_COMBO_I18N[lang].length];

  const handleRoll = () => {
    playMoktak(1.02);
    onRollBead();
  };

  return (
    <main className="sanctuary-home">
      {/* 상단 타이틀 배너 */}
      <div style={{ padding: '2px 2px 0' }}>
        <h1
          style={{
            margin: '0 0 4px',
            fontFamily: 'var(--font-serif)',
            fontSize: 21,
            color: 'var(--cypress-deep)',
          }}
        >
          📿 {t.practiceHubTitle}
        </h1>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {t.practiceHubSub}
        </p>
      </div>

      {/* 1. 인터랙티브 108 디지털 염주 카드 */}
      <section className="merit-card" style={{ textAlign: 'center' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 14, color: 'var(--cypress-deep)' }}>
            <Sparkles size={15} color="#d4821a" />
            <span>{t.practiceGardenTitle}</span>
          </span>
          <span className="temple-date-seal">
            {lotus.emoji} {lotusName}
          </span>
        </div>

        <button
          type="button"
          className="mala-interactive-btn"
          onClick={handleRoll}
          aria-label={t.malaRollBtn}
        >
          <span style={{ fontSize: 28, lineHeight: 1 }}>{lotus.emoji}</span>
          <strong style={{ fontSize: 24, fontFamily: 'var(--font-serif)', lineHeight: 1.1 }}>
            {cycleCount} <span style={{ fontSize: 13, opacity: 0.78 }}>/ 108</span>
          </strong>
          <span style={{ fontSize: 11, color: '#f6d58b', fontWeight: 700 }}>
            {t.malaRollBtn}
          </span>
        </button>

        <div className="mala-beads-row" aria-hidden="true">
          {Array.from({ length: visibleBeadsCount }).map((_, idx) => (
            <span
              key={idx}
              className={`mala-bead ${idx < filledInMini ? 'filled' : ''}`}
            />
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            fontSize: 12.2,
            fontWeight: 600,
            color: 'var(--text-secondary)',
            flexWrap: 'wrap',
          }}
        >
          <span>📿 {t.meritBeadsStat(practice.totalBeads)}</span>
          {completed108Rounds > 0 && <span>· 108배 {completed108Rounds}회</span>}
          <span>· 🔥 {t.meritStreakStat(practice.currentStreak)}</span>
        </div>

        <p style={{ margin: 0, fontSize: 11.8, color: 'var(--text-muted)' }}>
          {t.malaTapHint}
        </p>
      </section>

      {/* 2. 1분 싱잉볼 · 목탁 호흡 명상실 */}
      <MeditationPlayer
        lang={lang}
        lunar={lunar}
        prayerText={dailyPrayer}
        recommendMeditation={false}
      />
    </main>
  );
};
