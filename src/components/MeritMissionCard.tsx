import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { LanguageCode, PracticeProgress } from '../types/dharma';
import { UI_TEXT } from '../lib/i18n';
import { getLotusStage } from '../lib/practiceStorage';
import { playMoktak } from '../lib/soundEngine';

interface MeritMissionCardProps {
  lang: LanguageCode;
  todayIso: string;
  mission: string;
  practice: PracticeProgress;
  onComplete: () => void;
}

export const MeritMissionCard: React.FC<MeritMissionCardProps> = ({
  lang,
  todayIso,
  mission,
  practice,
  onComplete,
}) => {
  const t = UI_TEXT[lang];
  const isDoneToday = practice.completedDates.includes(todayIso);
  const lotus = getLotusStage(practice.totalBeads);
  const lotusLabel = t.lotusStageNames[lotus.stage - 1] || t.lotusStageNames[0];

  // 시각적 12알 염주 (108알을 12알 순환으로 직관적 표현)
  const visibleBeadsCount = 12;
  const filledInCycle =
    practice.totalBeads === 0
      ? 0
      : ((practice.totalBeads - 1) % visibleBeadsCount) + 1;

  const handleClick = () => {
    if (isDoneToday) return;
    playMoktak(1.05);
    onComplete();
  };

  return (
    <section className="merit-card">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <Sparkles size={16} color="#296254" style={{ flexShrink: 0 }} />
          <strong
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 15.5,
              color: 'var(--jade-deep)',
            }}
          >
            {t.meritSectionTitle}
          </strong>
        </div>

        <span
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            padding: '3px 9px',
            borderRadius: 999,
            background: 'rgba(255, 253, 248, 0.9)',
            border: '1px solid rgba(41, 98, 84, 0.25)',
            color: 'var(--jade-deep)',
          }}
        >
          {lotus.emoji} {lotusLabel}
        </span>
      </div>

      {/* 미션 문구 박스 */}
      <div
        style={{
          background: 'rgba(255, 254, 250, 0.92)',
          border: '1px solid rgba(41, 98, 84, 0.2)',
          borderRadius: 13,
          padding: '13px 14px',
          textAlign: 'center',
        }}
      >
        <strong
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'calc(15.2px * var(--fortune-font-scale, 1))',
            lineHeight: 1.55,
            color: 'var(--text-primary)',
            wordBreak: 'keep-all',
          }}
        >
          “{mission}”
        </strong>
      </div>

      {/* 디지털 염주 알 & 연꽃 스트릭 현황 */}
      <div className="mala-beads-row" aria-label="Digital Mala Beads">
        {Array.from({ length: visibleBeadsCount }).map((_, idx) => (
          <span
            key={idx}
            className={`mala-bead ${idx < filledInCycle ? 'filled' : ''}`}
          />
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          fontSize: 12,
          fontWeight: 600,
          color: 'var(--text-secondary)',
        }}
      >
        <span>📿 {t.meritBeadsStat(practice.totalBeads)}</span>
        <span>·</span>
        <span>🔥 {t.meritStreakStat(practice.currentStreak)}</span>
      </div>

      <button
        type="button"
        className={isDoneToday ? 'btn-gold-outline' : 'btn-temple'}
        onClick={handleClick}
        style={{ padding: '13px 14px', fontSize: 14 }}
      >
        <CheckCircle2 size={17} style={{ flexShrink: 0 }} />
        <span>{isDoneToday ? t.meritBtnDone : t.meritBtnComplete}</span>
      </button>

      <p
        style={{
          margin: 0,
          fontSize: 11.8,
          color: 'var(--text-muted)',
          textAlign: 'center',
          lineHeight: 1.45,
        }}
      >
        {t.meritEncourage}
      </p>
    </section>
  );
};
