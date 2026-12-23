import React, { useState, useRef, useMemo, useEffect } from 'react';
import {
  RotateCcw,
  Home,
  BookOpen,
  HeartHandshake,
  Coins,
  Activity,
  Flame,
  Sparkles,
  Compass,
  Clock,
  Gift,
  ChevronRight,
  Smile,
  HelpCircle,
} from 'lucide-react';
import {
  DharmaCategory,
  DharmaResultData,
  LanguageCode,
  PracticeProgress,
} from '../types/dharma';
import {
  ELEMENT_NAME_I18N,
  EXPRESSION_I18N,
  FACE_SHAPE_I18N,
  UI_TEXT,
  localizeGender,
} from '../lib/i18n';
import { generateExtraDharma } from '../lib/extraDharmaGenerator';
import { ExtraDharmaSection } from './ExtraDharmaSection';
import { TalismanCard } from './TalismanCard';
import { MeritMissionCard } from './MeritMissionCard';
import { MeditationPlayer } from './MeditationPlayer';
import { LotusEmblem } from './LotusEmblem';

interface DharmaResultProps {
  lang: LanguageCode;
  result: DharmaResultData;
  practice: PracticeProgress;
  onCompleteMerit: () => void;
  onRescan: () => void;
  onGoHome: () => void;
}

const CATEGORY_ICONS: Record<DharmaCategory['id'], React.ReactNode> = {
  connection: <HeartHandshake size={18} color="#b8533f" />,
  workWealth: <Coins size={18} color="#b58126" />,
  mindBody: <Activity size={18} color="#296254" />,
};

const CATEGORY_COLORS: Record<DharmaCategory['id'], string> = {
  connection: '#b8533f',
  workWealth: '#b58126',
  mindBody: '#296254',
};

export const DharmaResult: React.FC<DharmaResultProps> = ({
  lang,
  result,
  practice,
  onCompleteMerit,
  onRescan,
  onGoHome,
}) => {
  const t = UI_TEXT[lang];
  const { user, zodiac, metrics, myeongri, lunar, scanMode } = result;
  const isNoScan = scanMode === 'no-scan';

  // unse와 동일한 두 손가락 핀치 줌 글자 크기 조절
  const [fontScale, setFontScale] = useState<number>(1.0);
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartScaleRef = useRef<number>(1.0);

  // 추가 심층 수행 리포트 열림 상태 (AdMob 보상형 광고 확장 지점)
  const [showExtra, setShowExtra] = useState<boolean>(false);
  const extraAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setShowExtra(false);
  }, [metrics.capturedAt, scanMode]);

  const extraDharma = useMemo(
    () => (showExtra ? generateExtraDharma(result, lang) : null),
    [showExtra, result, lang]
  );

  const handleOpenExtra = () => {
    setShowExtra(true);
    window.setTimeout(() => {
      extraAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      pinchStartDistRef.current = dist;
      pinchStartScaleRef.current = fontScale;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (
      e.touches.length === 2 &&
      pinchStartDistRef.current !== null &&
      pinchStartDistRef.current > 10
    ) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const ratio = dist / pinchStartDistRef.current;
      const nextScale = Math.min(1.7, Math.max(0.85, pinchStartScaleRef.current * ratio));
      setFontScale(Number(nextScale.toFixed(2)));
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length < 2) {
      pinchStartDistRef.current = null;
    }
  };

  const localizedElement = ELEMENT_NAME_I18N[lang][myeongri.element];
  const localizedFaceShape = FACE_SHAPE_I18N[lang][metrics.faceShape];
  const localizedExpression = EXPRESSION_I18N[lang][metrics.expression];

  return (
    <main
      className="result-wrap"
      style={{ '--fortune-font-scale': fontScale } as React.CSSProperties}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. 오늘의 안색·마음 기운 메인 카드 */}
      <section
        className="sanctuary-card result-card-enter"
        style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '18px 16px' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            borderBottom: '1px solid rgba(181, 130, 38, 0.2)',
            paddingBottom: 10,
            gap: 8,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 6,
              fontSize: 13,
              color: 'var(--jade-deep)',
            }}
          >
            <LotusEmblem size={18} />
            <strong style={{ fontSize: 14.5, color: 'var(--text-primary)' }}>
              {t.formatUserName(user.name)}
            </strong>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              ({localizeGender(user.gender, lang)} · {zodiac})
            </span>
          </div>

          <span className="temple-date-seal">
            {lunar.lunarText} · {isNoScan ? t.modeTagNoScan : t.modeTagFace}
          </span>
        </div>

        {/* 스냅샷(또는 연꽃 엠블럼) & 마음 맑기 점수 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
            padding: '4px 0 4px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
            {!isNoScan && metrics.snapshotDataUrl ? (
              <img
                src={metrics.snapshotDataUrl}
                alt={t.badgeFaceLabel}
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2.5px solid var(--gold-main)',
                  boxShadow: '0 4px 16px rgba(181, 130, 38, 0.28)',
                }}
              />
            ) : (
              <div
                style={{
                  width: 76,
                  height: 76,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #fffdf8, #efe5d1)',
                  border: '2.5px solid var(--gold-main)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 16px rgba(181, 130, 38, 0.22)',
                }}
              >
                <LotusEmblem size={42} />
              </div>
            )}
            <span style={{ fontSize: 11, color: 'var(--gold-deep)', fontWeight: 600 }}>
              {isNoScan ? t.badgeNoScanLabel : t.badgeFaceLabel}
            </span>
          </div>

          <div
            style={{
              width: 1,
              height: 54,
              background:
                'linear-gradient(180deg, rgba(181, 130, 38, 0.05), rgba(181, 130, 38, 0.4), rgba(181, 130, 38, 0.05))',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
            <div className="score-gauge-wrap">
              <svg width="82" height="82" viewBox="0 0 82 82" className="score-gauge-svg">
                <defs>
                  <linearGradient id="clarityRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3c8270" />
                    <stop offset="55%" stopColor="#296254" />
                    <stop offset="100%" stopColor="#c9963b" />
                  </linearGradient>
                </defs>
                <circle
                  cx="41"
                  cy="41"
                  r="35"
                  fill="#fffdf8"
                  stroke="rgba(181, 130, 38, 0.2)"
                  strokeWidth="5.5"
                />
                <circle
                  cx="41"
                  cy="41"
                  r="35"
                  fill="none"
                  stroke="url(#clarityRingGrad)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 35}
                  strokeDashoffset={
                    2 *
                    Math.PI *
                    35 *
                    (1 - Math.min(100, Math.max(0, result.clarityScore)) / 100)
                  }
                  transform="rotate(-90 41 41)"
                />
              </svg>
              <div className="score-gauge-inner">
                <span
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: 'var(--jade-deep)',
                    lineHeight: 1,
                  }}
                >
                  {result.clarityScore}
                </span>
                <span
                  style={{
                    fontSize: 9.5,
                    color: 'var(--gold-deep)',
                    marginTop: 2,
                    fontWeight: 700,
                  }}
                >
                  {t.clarityScoreLabel}
                </span>
              </div>
            </div>
            <span style={{ fontSize: 11, color: 'var(--gold-deep)', fontWeight: 600 }}>
              {t.outOf100}
            </span>
          </div>
        </div>

        {/* 오늘의 기운 뱃지 + 헤드라인 */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="aura-banner-pill">
            <span>{t.todayAuraPrefix}:</span>
            <span>{result.auraTitle}</span>
          </div>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: `calc(${lang === 'ko' ? 20 : 18.5}px * var(--fortune-font-scale, 1))`,
              lineHeight: 1.44,
              color: 'var(--text-primary)',
              margin: 0,
              wordBreak: 'keep-all',
            }}
          >
            {result.headline}
          </h1>
          <div className="saju-harmony-chip">
            <span>☯</span>
            <span>
              {result.saju.harmonyLabel} · {result.saju.sipshinName}
            </span>
          </div>
        </div>

        {/* 내면의 상태 바 (예: 평온함 75% · 조급함 25%) */}
        <div
          style={{
            background: 'rgba(255, 254, 250, 0.88)',
            border: '1px solid rgba(181, 130, 38, 0.24)',
            borderRadius: 13,
            padding: '11px 13px',
            display: 'flex',
            flexDirection: 'column',
            gap: 7,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <span style={{ color: 'var(--jade-deep)' }}>
              {result.mindBalance.primaryLabel} {result.mindBalance.primaryPercent}%
            </span>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{t.innerStateLabel}</span>
            <span style={{ color: 'var(--lotus-rose)' }}>
              {result.mindBalance.secondaryLabel} {result.mindBalance.secondaryPercent}%
            </span>
          </div>
          <div className="mind-weather-bar" aria-hidden="true">
            <div
              className="mind-weather-primary"
              style={{ width: `${result.mindBalance.primaryPercent}%` }}
            />
          </div>
        </div>

        {/* 마음 거울 총평 */}
        <div className="sutra-reading-box">
          <div
            style={{
              fontSize: 11.8,
              fontWeight: 700,
              color: 'var(--jade-deep)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span>🪷</span>
            <span>{t.overallReadingTitle}</span>
          </div>
          <p
            style={{
              margin: 0,
              fontSize: 'calc(13.8px * var(--fortune-font-scale, 1))',
              lineHeight: 1.72,
              color: 'var(--text-primary)',
            }}
          >
            {result.overallReading}
          </p>
        </div>
      </section>

      {/* 2. 오늘의 부처님 말씀(법구) & 한 줄 화두 */}
      <section className="scripture-card result-card-enter">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 6,
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <BookOpen size={17} color="#855b14" style={{ flexShrink: 0 }} />
            <strong
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 15.5,
                color: 'var(--jade-deep)',
              }}
            >
              {t.scriptureSectionTitle}
            </strong>
          </div>
          <span className="tag-pill">{result.scripture.source}</span>
        </div>

        <div className="scripture-quote-box">
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-serif)',
              fontSize: 'calc(16.2px * var(--fortune-font-scale, 1))',
              lineHeight: 1.68,
              fontWeight: 700,
              color: 'var(--text-primary)',
              wordBreak: 'keep-all',
            }}
          >
            “{result.scripture.verse}”
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '0 2px' }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--gold-deep)' }}>
            ✦ {t.modernNoteLabel}
          </span>
          <p
            style={{
              margin: 0,
              fontSize: 'calc(13.5px * var(--fortune-font-scale, 1))',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
            }}
          >
            {result.scripture.commentary}
          </p>
        </div>

        <div className="hwadu-box">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--jade-deep)',
            }}
          >
            <HelpCircle size={14} />
            <span>{t.hwaduLabel}</span>
          </div>
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-serif)',
              fontSize: 'calc(14.5px * var(--fortune-font-scale, 1))',
              lineHeight: 1.58,
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}
          >
            {result.scripture.hwadu}
          </p>
        </div>
      </section>

      {/* 1-B. 안색·마음 기운 세부 진단 */}
      <section className="hanji-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Smile size={16} color="#296254" style={{ flexShrink: 0 }} />
          <strong
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 15,
              color: 'var(--jade-deep)',
            }}
          >
            {isNoScan ? t.auraCardTitleNoScan : t.auraCardTitleScan}
          </strong>
        </div>

        <div className="tag-row">
          {isNoScan ? (
            <>
              <span className="tag-pill">{t.tagDayPillar(myeongri.dayGanji)}</span>
              <span className="tag-pill">{t.tagElement(localizedElement)}</span>
              <span className="tag-pill">{lunar.lunarText}</span>
            </>
          ) : (
            <>
              <span className="tag-pill">{t.tagSmile(metrics.smileScore)}</span>
              <span className="tag-pill">{t.tagTension(metrics.tensionScore)}</span>
              <span className="tag-pill">{t.tagFaceShape(localizedFaceShape)}</span>
              <span className="tag-pill">{localizedExpression}</span>
            </>
          )}
        </div>

        <p
          style={{
            margin: 0,
            fontSize: 'calc(13.5px * var(--fortune-font-scale, 1))',
            lineHeight: 1.65,
            color: 'var(--text-secondary)',
          }}
        >
          {result.auraReading}
        </p>

        {result.auraHighlights.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 5,
              background: 'rgba(246, 241, 230, 0.72)',
              border: '1px solid rgba(181, 130, 38, 0.18)',
              borderRadius: 12,
              padding: '10px 12px',
            }}
          >
            {result.auraHighlights.map((hl, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 6,
                  fontSize: 'calc(12.6px * var(--fortune-font-scale, 1))',
                  lineHeight: 1.5,
                  color: 'var(--jade-deep)',
                  fontWeight: 500,
                }}
              >
                <span>🪷</span>
                <span>{hl}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. 오늘의 인연·재물/일·마음 흐름 & 경계할 번뇌(삼독심) */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {result.categories.map((cat) => {
          const icon = CATEGORY_ICONS[cat.id];
          const color = CATEGORY_COLORS[cat.id];
          return (
            <article className="cat-card result-card-enter" key={cat.id}>
              <div className="cat-head">
                <div className="cat-title" style={{ color }}>
                  {icon}
                  <span>{cat.title}</span>
                </div>
                <span className="cat-score-pill" style={{ color, flexShrink: 0 }}>
                  {t.scoreUnit(cat.score)}
                </span>
              </div>
              <div className="cat-bar-track" aria-hidden="true">
                <div
                  className="cat-bar-fill"
                  style={{
                    width: `${Math.min(100, Math.max(15, cat.score))}%`,
                    background: `linear-gradient(90deg, ${color}88, ${color})`,
                  }}
                />
              </div>
              <strong
                style={{
                  fontSize: 'calc(14px * var(--fortune-font-scale, 1))',
                  color: 'var(--text-primary)',
                  lineHeight: 1.45,
                }}
              >
                {cat.summary}
              </strong>
              <p
                style={{
                  margin: 0,
                  fontSize: 'calc(13.4px * var(--fortune-font-scale, 1))',
                  lineHeight: 1.65,
                  color: 'var(--text-secondary)',
                }}
              >
                {cat.detail}
              </p>
            </article>
          );
        })}

        {/* 경계할 번뇌 (삼독심: 탐·진·치) */}
        <article className="poison-card result-card-enter">
          <div className="cat-head">
            <div className="cat-title" style={{ color: '#9c3d2d' }}>
              <Flame size={18} color="#b8533f" />
              <span>{t.threePoisonSectionTitle}</span>
            </div>
            <span
              className="cat-score-pill"
              style={{
                color: '#9c3d2d',
                borderColor: 'rgba(184, 83, 63, 0.35)',
                background: 'rgba(255, 250, 246, 0.9)',
              }}
            >
              {t.threePoisonCautionLevel} {result.threePoison.intensity}%
            </span>
          </div>

          <div>
            <strong
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'calc(15.5px * var(--fortune-font-scale, 1))',
                color: '#802f21',
                display: 'block',
              }}
            >
              {result.threePoison.name}
            </strong>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {result.threePoison.subtitle}
            </span>
          </div>

          <p
            style={{
              margin: 0,
              fontSize: 'calc(13.4px * var(--fortune-font-scale, 1))',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
            }}
          >
            {result.threePoison.advice}
          </p>

          <div
            style={{
              background: 'rgba(255, 254, 250, 0.92)',
              border: '1px solid rgba(184, 83, 63, 0.24)',
              borderRadius: 12,
              padding: '10px 12px',
            }}
          >
            <span
              style={{
                display: 'block',
                fontSize: 11.2,
                fontWeight: 700,
                color: '#9c3d2d',
                marginBottom: 4,
              }}
            >
              🌿 {t.threePoisonTipLabel}
            </span>
            <strong
              style={{
                fontSize: 'calc(13.3px * var(--fortune-font-scale, 1))',
                color: 'var(--text-primary)',
                lineHeight: 1.5,
              }}
            >
              {result.threePoison.preventionTip}
            </strong>
          </div>
        </article>
      </section>

      {/* 4. 불교 감성 행운 요소 & 디지털 수호 부적 카드 */}
      <section className="hanji-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={16} color="#b58126" style={{ flexShrink: 0 }} />
          <strong
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 15.5,
              color: 'var(--jade-deep)',
            }}
          >
            {t.luckySectionTitle}
          </strong>
        </div>

        <div className="lucky-grid">
          <div className="lucky-box">
            <span>{t.luckyColorLabel}</span>
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <i
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: result.lucky.colorHex,
                  border: '1.5px solid rgba(74, 58, 42, 0.35)',
                  display: 'inline-block',
                  flexShrink: 0,
                }}
              />
              <span>{result.lucky.colorName}</span>
            </strong>
            <span style={{ fontSize: 10.8, marginTop: 4, marginBottom: 0, lineHeight: 1.4 }}>
              {result.lucky.obangsaekNote}
            </span>
          </div>

          <div className="lucky-box">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Gift size={11} color="#b58126" />
              {t.luckyItemLabel}
            </span>
            <strong>{result.lucky.item}</strong>
          </div>

          <div className="lucky-box">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Compass size={11} color="#296254" />
              {t.luckyDirectionLabel}
            </span>
            <strong style={{ fontSize: 12.6, lineHeight: 1.4 }}>{result.lucky.direction}</strong>
          </div>

          <div className="lucky-box">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Clock size={11} color="#b8533f" />
              {t.luckyTimeLabel}
            </span>
            <strong style={{ fontSize: 12.6, lineHeight: 1.4 }}>{result.lucky.auspiciousTime}</strong>
          </div>
        </div>

        <TalismanCard
          lang={lang}
          userName={user.name}
          dateText={myeongri.dateText}
          lunarText={lunar.lunarText}
          phrase={result.lucky.talismanPhrase}
          sub={result.lucky.talismanSub}
        />
      </section>

      {/* 5. 매일 앱을 켜게 만드는 작은 공덕(선업) 미션 + 디지털 염주/연꽃 */}
      <MeritMissionCard
        lang={lang}
        todayIso={myeongri.isoDate}
        mission={result.meritMission}
        practice={practice}
        onComplete={onCompleteMerit}
      />

      {/* 6. 음력 · 불교 절기 & 1분 호흡 · 싱잉볼 · 목탁 명상 */}
      <MeditationPlayer
        lang={lang}
        lunar={lunar}
        prayerText={result.prayerText}
        recommendMeditation={result.recommendMeditation}
      />

      {/* 7. 추가 심층 수행 가이드 버튼 (unse와 동일한 AdMob 확장 패턴) */}
      <div ref={extraAnchorRef} style={{ scrollMarginTop: 72 }}>
        {!showExtra ? (
          <button
            type="button"
            className="btn-extra-dharma"
            onClick={handleOpenExtra}
          >
            <div className="btn-extra-top">
              <LotusEmblem size={20} />
              <span>{t.btnExtraDharma}</span>
              <ChevronRight size={18} color="#f3d78f" style={{ flexShrink: 0 }} />
            </div>
            <span className="btn-extra-sub">{t.btnExtraDharmaSub}</span>
          </button>
        ) : (
          extraDharma && (
            <ExtraDharmaSection lang={lang} extra={extraDharma} isNoScan={isNoScan} />
          )
        )}
      </div>

      {/* 8. 하단 버튼 (처음으로 / 다시 스캔하기) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 4 }}>
        <button
          type="button"
          className="btn-temple"
          onClick={onGoHome}
          style={{ padding: '14px 10px', fontSize: 14, lineHeight: 1.25 }}
        >
          <Home size={16} style={{ flexShrink: 0 }} />
          <span>{t.btnGoHome}</span>
        </button>

        <button
          type="button"
          className="btn-gold-outline"
          onClick={onRescan}
          style={{ padding: '14px 10px', fontSize: 14, lineHeight: 1.25 }}
        >
          <RotateCcw size={16} style={{ flexShrink: 0 }} />
          <span>{isNoScan ? t.btnViewAgain : t.btnRescan}</span>
        </button>
      </div>
    </main>
  );
};
