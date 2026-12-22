import React, { useEffect, useRef, useState } from 'react';
import { Moon, Volume2, Play, Square, CalendarHeart } from 'lucide-react';
import { LanguageCode, LunarDayInfo } from '../types/dharma';
import { UI_TEXT } from '../lib/i18n';
import { playMoktak, playSingingBowl } from '../lib/soundEngine';

interface MeditationPlayerProps {
  lang: LanguageCode;
  lunar: LunarDayInfo;
  prayerText: string;
  recommendMeditation: boolean;
}

const TOTAL_SECONDS = 60;

export const MeditationPlayer: React.FC<MeditationPlayerProps> = ({
  lang,
  lunar,
  prayerText,
  recommendMeditation,
}) => {
  const t = UI_TEXT[lang];
  const [isRunning, setIsRunning] = useState(false);
  const [remaining, setRemaining] = useState(TOTAL_SECONDS);
  const [completedOnce, setCompletedOnce] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) return;

    timerRef.current = window.setInterval(() => {
      setRemaining((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          playSingingBowl(5.8, 216);
          setIsRunning(false);
          setCompletedOnce(true);
          return TOTAL_SECONDS;
        }
        // 12초 주기 호흡마다 부드러운 싱잉볼/목탁 가이드음
        const elapsed = TOTAL_SECONDS - next;
        if (elapsed % 12 === 0) {
          playSingingBowl(4.8, 216);
        } else if (elapsed % 12 === 6) {
          playMoktak(0.95);
        }
        return next;
      });
    }, 1000);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [isRunning]);

  const handleToggle = () => {
    if (isRunning) {
      setIsRunning(false);
      setRemaining(TOTAL_SECONDS);
    } else {
      setCompletedOnce(false);
      setRemaining(TOTAL_SECONDS);
      setIsRunning(true);
      playSingingBowl(5.2, 216);
    }
  };

  // 12초 호흡 사이클: 0~3 들이마시기(4초), 4~5 머물기(2초), 6~11 내쉬기(6초)
  const elapsed = TOTAL_SECONDS - remaining;
  const cycleSec = elapsed % 12;
  const breathPhase: 'inhale' | 'hold' | 'exhale' =
    cycleSec < 4 ? 'inhale' : cycleSec < 6 ? 'hold' : 'exhale';
  const breathText =
    breathPhase === 'inhale'
      ? t.breathInhale
      : breathPhase === 'hold'
      ? t.breathHold
      : t.breathExhale;

  return (
    <section className="hanji-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* 음력 · 불교 절기 헤더 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <Moon size={16} color="#b58126" style={{ flexShrink: 0 }} />
        <strong
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 15.5,
            color: 'var(--jade-deep)',
          }}
        >
          {t.lunarSectionTitle}
        </strong>
      </div>

      {/* 음력 날짜 & 재일/절기 박스 */}
      <div
        style={{
          background: 'rgba(255, 254, 250, 0.92)',
          border: '1px solid rgba(181, 130, 38, 0.25)',
          borderRadius: 13,
          padding: '11px 13px',
          display: 'flex',
          flexDirection: 'column',
          gap: 5,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 6,
          }}
        >
          <strong style={{ fontSize: 13.8, color: 'var(--text-primary)' }}>
            🌙 {lunar.lunarText}
          </strong>
          {lunar.specialDayName && (
            <span className="tag-pill" style={{ background: 'rgba(184, 83, 63, 0.12)', borderColor: 'rgba(184, 83, 63, 0.32)', color: '#8f3929' }}>
              {lunar.specialDayName}
            </span>
          )}
        </div>

        {lunar.specialDayDesc && (
          <p
            style={{
              margin: 0,
              fontSize: 'calc(12.6px * var(--fortune-font-scale, 1))',
              lineHeight: 1.55,
              color: 'var(--text-secondary)',
            }}
          >
            {lunar.specialDayDesc}
          </p>
        )}

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            color: 'var(--jade-deep)',
            fontWeight: 600,
          }}
        >
          <CalendarHeart size={13} style={{ flexShrink: 0 }} />
          <span>
            {t.lunarUpcomingPrefix(
              lunar.upcomingEventName,
              lunar.upcomingEventDday,
              lunar.upcomingEventDateText
            )}
          </span>
        </div>
      </div>

      {/* 긴장/피로 감지 시 명상 추천 배너 */}
      {recommendMeditation && (
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 12,
            background: 'rgba(184, 83, 63, 0.1)',
            border: '1px solid rgba(184, 83, 63, 0.28)',
            fontSize: 12.5,
            lineHeight: 1.5,
            color: '#803425',
            fontWeight: 500,
          }}
        >
          🪷 {t.meditationRecommendBanner}
        </div>
      )}

      {/* 1분 호흡 · 싱잉볼 · 목탁 명상 */}
      <div
        style={{
          background: 'rgba(41, 98, 84, 0.06)',
          border: '1px solid rgba(41, 98, 84, 0.22)',
          borderRadius: 14,
          padding: '14px 13px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            fontSize: 13.5,
            fontWeight: 700,
            color: 'var(--jade-deep)',
          }}
        >
          <Volume2 size={15} />
          <span>{t.meditationTitle}</span>
        </div>

        <div className={`meditation-halo ${isRunning ? breathPhase : ''}`}>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 28,
              fontWeight: 700,
              color: 'var(--jade-deep)',
              lineHeight: 1,
            }}
          >
            {isRunning ? `${remaining}s` : '1:00'}
          </span>
          <span style={{ fontSize: 10.5, color: 'var(--gold-deep)', marginTop: 4, fontWeight: 600 }}>
            {isRunning ? (breathPhase === 'inhale' ? 'IN' : breathPhase === 'hold' ? 'HOLD' : 'OUT') : 'ZEN'}
          </span>
        </div>

        {isRunning && (
          <strong style={{ fontSize: 13.5, color: 'var(--jade-deep)' }}>{breathText}</strong>
        )}

        {completedOnce && !isRunning && (
          <p style={{ margin: 0, fontSize: 12.8, color: 'var(--jade-deep)', fontWeight: 600 }}>
            🪷 {t.meditationDoneMsg}
          </p>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button
            type="button"
            className="btn-gold-outline"
            onClick={() => playSingingBowl(4.6, 216)}
            style={{ padding: '10px 8px', fontSize: 12.6 }}
          >
            🔔 {t.meditationBtnBowl}
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => playMoktak(1.0)}
            style={{ padding: '10px 8px', fontSize: 12.6 }}
          >
            🪵 {t.meditationBtnMoktak}
          </button>
        </div>

        <button
          type="button"
          className="btn-temple"
          onClick={handleToggle}
          style={{ padding: '12px 14px', fontSize: 14 }}
        >
          {isRunning ? <Square size={15} /> : <Play size={15} />}
          <span>{isRunning ? t.meditationBtnStop : t.meditationBtnStart}</span>
        </button>
      </div>

      {/* 오늘의 짧은 발원문 */}
      <div className="sutra-reading-box">
        <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--gold-deep)' }}>
          🙏 {t.prayerLabel}
        </span>
        <p
          style={{
            margin: 0,
            fontFamily: 'var(--font-serif)',
            fontSize: 'calc(13.5px * var(--fortune-font-scale, 1))',
            lineHeight: 1.7,
            color: 'var(--text-primary)',
          }}
        >
          {prayerText}
        </p>
      </div>
    </section>
  );
};
