import React from 'react';
import {
  Clock,
  Compass,
  Eye,
  HeartHandshake,
  MessageCircleHeart,
  Moon,
  Quote,
  Sparkles,
  Sun,
  Sunset,
  Utensils,
  Coffee,
  Feather,
  Leaf,
} from 'lucide-react';
import { ExtraDharmaData, LanguageCode } from '../types/dharma';
import { UI_TEXT } from '../lib/i18n';
import { LotusEmblem } from './LotusEmblem';

interface ExtraDharmaSectionProps {
  lang: LanguageCode;
  extra: ExtraDharmaData;
  isNoScan: boolean;
}

const TIME_ICONS: Record<string, React.ReactNode> = {
  morning: <Sun size={15} color="#b58126" />,
  afternoon: <Sparkles size={15} color="#296254" />,
  evening: <Sunset size={15} color="#b8533f" />,
  night: <Moon size={15} color="#586580" />,
};

const ZONE_COLORS: Record<string, string> = {
  forehead: '#296254',
  eyes: '#3b647d',
  nose: '#b58126',
  mouth: '#b8533f',
};

const PRACTICE_ICONS: Record<string, React.ReactNode> = {
  speech: <MessageCircleHeart size={16} color="#b8533f" />,
  mind: <Feather size={16} color="#296254" />,
  action: <Leaf size={16} color="#b58126" />,
};

export const ExtraDharmaSection: React.FC<ExtraDharmaSectionProps> = ({
  lang,
  extra,
  isNoScan,
}) => {
  const t = UI_TEXT[lang];
  const { mindZones, timeSlots, goldenTimeLabel, connectionGuide, practicePoints, templeBonus } =
    extra;

  return (
    <div className="extra-fortune-wrap result-card-enter">
      <div className="extra-section-banner">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <LotusEmblem size={20} />
          <strong>{t.extraHeaderTitle}</strong>
        </div>
        <span>{t.extraHeaderSub}</span>
      </div>

      {/* 1. 부위별 마음 기운 살핌 */}
      <section className="extra-card">
        <div className="extra-card-head">
          <div className="extra-card-title" style={{ color: 'var(--jade-deep)' }}>
            <Eye size={17} style={{ flexShrink: 0 }} />
            <span>{isNoScan ? t.extraZoneTitleNoScan : t.extraZoneTitleScan}</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {mindZones.map((zone) => {
            const color = ZONE_COLORS[zone.id] || '#296254';
            return (
              <div key={zone.id} className="extra-sub-box">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <strong
                    style={{
                      fontSize: 'calc(13.8px * var(--fortune-font-scale, 1))',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {zone.label}
                  </strong>
                  <span style={{ fontSize: 12, fontWeight: 700, color }}>
                    {t.scoreUnit(zone.score)}
                  </span>
                </div>

                <div className="cat-bar-track" style={{ margin: '2px 0' }} aria-hidden="true">
                  <div
                    className="cat-bar-fill"
                    style={{
                      width: `${Math.min(100, Math.max(15, zone.score))}%`,
                      background: `linear-gradient(90deg, ${color}88, ${color})`,
                    }}
                  />
                </div>

                <span style={{ fontSize: 11.5, color: 'var(--gold-deep)', fontWeight: 600 }}>
                  🪷 {zone.tag}
                </span>

                <p
                  style={{
                    margin: 0,
                    fontSize: 'calc(13px * var(--fortune-font-scale, 1))',
                    lineHeight: 1.62,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {zone.reading}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. 시간대별 마음 흐름 */}
      <section className="extra-card">
        <div className="extra-card-head">
          <div className="extra-card-title" style={{ color: 'var(--gold-deep)' }}>
            <Clock size={17} style={{ flexShrink: 0 }} />
            <span>{t.extraTimeTitle}</span>
          </div>
        </div>

        <div className="golden-time-banner">
          <Sparkles size={14} color="#b58126" style={{ flexShrink: 0 }} />
          <span>
            {t.extraGoldenTimePrefix}: <strong>{goldenTimeLabel}</strong>
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {timeSlots.map((slot) => (
            <div
              key={slot.id}
              className={`extra-sub-box ${slot.isGolden ? 'is-golden-slot' : ''}`}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  {TIME_ICONS[slot.id]}
                  <strong style={{ fontSize: 'calc(13.6px * var(--fortune-font-scale, 1))' }}>
                    {slot.label}
                  </strong>
                  <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                    {slot.timeRange}
                  </span>
                  {slot.isGolden && (
                    <span className="golden-pill-tag">{t.extraGoldenBadge}</span>
                  )}
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--jade-deep)' }}>
                  {t.scoreUnit(slot.score)}
                </span>
              </div>

              <strong style={{ fontSize: 'calc(13px * var(--fortune-font-scale, 1))', color: 'var(--jade-deep)' }}>
                {slot.summary}
              </strong>
              <p
                style={{
                  margin: 0,
                  fontSize: 'calc(12.8px * var(--fortune-font-scale, 1))',
                  lineHeight: 1.6,
                  color: 'var(--text-secondary)',
                }}
              >
                {slot.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 좋은 인연 & 방위 가이드 */}
      <section className="extra-card">
        <div className="extra-card-head">
          <div className="extra-card-title" style={{ color: '#9c4333' }}>
            <HeartHandshake size={17} style={{ flexShrink: 0 }} />
            <span>{t.extraConnectionTitle}</span>
          </div>
        </div>

        <div className="lucky-grid">
          <div className="lucky-box">
            <span>{t.extraGoodZodiacLabel}</span>
            <strong>{connectionGuide.goodZodiacs.join(' · ')}</strong>
          </div>
          <div className="lucky-box">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Compass size={11} color="#b58126" />
              {t.extraDirectionLabel}
            </span>
            <strong>{connectionGuide.luckyDirection}</strong>
          </div>
          <div className="lucky-box" style={{ gridColumn: '1 / -1' }}>
            <span>{t.extraConnectionTipLabel}</span>
            <strong
              style={{
                display: 'block',
                color: 'var(--jade-deep)',
                marginBottom: 4,
                fontSize: 'calc(13.6px * var(--fortune-font-scale, 1))',
              }}
            >
              {connectionGuide.connectionSummary}
            </strong>
            <p
              style={{
                margin: 0,
                fontSize: 'calc(12.8px * var(--fortune-font-scale, 1))',
                lineHeight: 1.6,
                color: 'var(--text-secondary)',
              }}
            >
              {connectionGuide.connectionTip}
            </p>
          </div>
        </div>
      </section>

      {/* 4. 일상 속 3가지 마음 수행 */}
      <section className="extra-card">
        <div className="extra-card-title" style={{ color: 'var(--jade-deep)' }}>
          <Leaf size={17} style={{ flexShrink: 0 }} />
          <span>{t.extraPracticeTitle}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {practicePoints.map((item) => (
            <div key={item.id} className="extra-sub-box">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13.5, color: 'var(--text-primary)' }}>
                {PRACTICE_ICONS[item.id]}
                <span>{item.title}</span>
              </div>
              <strong style={{ fontSize: 'calc(13.2px * var(--fortune-font-scale, 1))', color: 'var(--jade-deep)' }}>
                {item.highlight}
              </strong>
              <p
                style={{
                  margin: 0,
                  fontSize: 'calc(12.8px * var(--fortune-font-scale, 1))',
                  lineHeight: 1.6,
                  color: 'var(--text-secondary)',
                }}
              >
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. 사찰 공양 · 차 · 선사의 한 줄 */}
      <section className="extra-card">
        <div className="extra-card-title" style={{ color: 'var(--gold-deep)' }}>
          <Coffee size={17} style={{ flexShrink: 0 }} />
          <span>{t.extraTempleBonusTitle}</span>
        </div>

        <div className="lucky-grid">
          <div className="lucky-box">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Utensils size={11} color="#296254" />
              {t.extraTempleFoodLabel}
            </span>
            <strong>{templeBonus.templeFood}</strong>
          </div>
          <div className="lucky-box">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Coffee size={11} color="#b58126" />
              {t.extraTeaLabel}
            </span>
            <strong>{templeBonus.teaRecommendation}</strong>
          </div>
        </div>

        <div className="extra-motto-box">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11.5,
              fontWeight: 700,
              color: 'var(--jade-deep)',
            }}
          >
            <Quote size={13} />
            <span>{t.extraZenMottoLabel}</span>
          </div>
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-serif)',
              fontSize: 'calc(14.8px * var(--fortune-font-scale, 1))',
              lineHeight: 1.65,
              color: 'var(--text-primary)',
            }}
          >
            “{templeBonus.zenMotto}”
          </p>
        </div>
      </section>
    </div>
  );
};
