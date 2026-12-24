import React, { useRef, useState, useEffect, useMemo } from 'react';
import {
  Camera,
  ImagePlus,
  ShieldCheck,
  Calendar,
  User,
  BookOpen,
  AlertCircle,
  Moon,
  ChevronRight,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  LanguageCode,
  LunarDayInfo,
  MyeongriDay,
  PracticeProgress,
  UserProfile,
} from '../types/dharma';
import { UI_TEXT, localizeGender } from '../lib/i18n';
import { getLotusStage } from '../lib/practiceStorage';
import { KO_SCRIPTURE_BANK, I18N_SCRIPTURE_BANK } from '../lib/scriptureBank';
import { playMoktak, playSingingBowl } from '../lib/soundEngine';

interface LandingViewProps {
  lang: LanguageCode;
  myeongri: MyeongriDay;
  lunar: LunarDayInfo;
  practice: PracticeProgress;
  user: UserProfile;
  onChangeUser: (next: UserProfile) => void;
  onStartCamera: () => void;
  onUploadPhoto: (file: File) => void;
  onNoScan: () => void;
  onOpenPracticeTab: () => void;
  onOpenCalendarTab: () => void;
  isPhotoAnalyzing: boolean;
  photoError: string | null;
  forceExpandProfile?: boolean;
}

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: CURRENT_YEAR - 1920 + 1 }, (_, i) => CURRENT_YEAR - i);
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

export const LandingView: React.FC<LandingViewProps> = ({
  lang,
  myeongri,
  lunar,
  practice,
  user,
  onChangeUser,
  onStartCamera,
  onUploadPhoto,
  onNoScan,
  onOpenPracticeTab,
  onOpenCalendarTab,
  isPhotoAnalyzing,
  photoError,
  forceExpandProfile = false,
}) => {
  const t = UI_TEXT[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const profileSectionRef = useRef<HTMLDivElement>(null);

  const isProfileComplete = Boolean(user.name.trim() && user.birthDate);
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(!isProfileComplete);
  const [validationErrorKey, setValidationErrorKey] = useState<'name' | 'birth' | null>(null);

  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedDay, setSelectedDay] = useState('');

  useEffect(() => {
    if (forceExpandProfile) {
      setIsEditingProfile(true);
      profileSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [forceExpandProfile]);

  useEffect(() => {
    if (user.birthDate) {
      const parts = user.birthDate.split('-');
      if (parts.length === 3) {
        setSelectedYear(parts[0]);
        setSelectedMonth(String(Number(parts[1])));
        setSelectedDay(String(Number(parts[2])));
      }
    }
  }, [user.birthDate]);

  const maxDays =
    selectedYear && selectedMonth
      ? new Date(Number(selectedYear), Number(selectedMonth), 0).getDate()
      : 31;
  const days = Array.from({ length: maxDays }, (_, i) => i + 1);

  // 오늘의 산사 한 줄 법구 프리뷰 (날짜별 자동 변경)
  const dailyPreviewVerse = useMemo(() => {
    const pool =
      lang === 'ko'
        ? [...KO_SCRIPTURE_BANK.serene, ...KO_SCRIPTURE_BANK.radiant]
        : [...I18N_SCRIPTURE_BANK[lang].serene, ...I18N_SCRIPTURE_BANK[lang].radiant];
    return pool[myeongri.daySeed % pool.length];
  }, [lang, myeongri.daySeed]);

  const lotus = getLotusStage(practice.totalBeads);
  const lotusName = t.lotusStageNames[lotus.stage - 1] || t.lotusStageNames[0];

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValidationErrorKey(null);
    onChangeUser({ ...user, name: e.target.value });
  };

  const handleBirthChange = (y: string, m: string, d: string) => {
    setValidationErrorKey(null);
    setSelectedYear(y);
    setSelectedMonth(m);

    let validDay = d;
    if (y && m && d) {
      const limit = new Date(Number(y), Number(m), 0).getDate();
      if (Number(d) > limit) validDay = String(limit);
    }
    setSelectedDay(validDay);

    if (y && m && validDay) {
      const formatted = `${y}-${String(m).padStart(2, '0')}-${String(validDay).padStart(2, '0')}`;
      onChangeUser({ ...user, birthDate: formatted });
    } else {
      onChangeUser({ ...user, birthDate: '' });
    }
  };

  const validateAndProceed = (action: () => void) => {
    if (!user.name.trim()) {
      setIsEditingProfile(true);
      setValidationErrorKey('name');
      window.setTimeout(() => nameInputRef.current?.focus(), 60);
      return;
    }
    if (!selectedYear || !selectedMonth || !selectedDay || !user.birthDate) {
      setIsEditingProfile(true);
      setValidationErrorKey('birth');
      profileSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setValidationErrorKey(null);
    setIsEditingProfile(false);
    action();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadPhoto(file);
      e.target.value = '';
    }
  };

  const validationMessage =
    validationErrorKey === 'name'
      ? t.valNameRequired
      : validationErrorKey === 'birth'
      ? t.valBirthRequired
      : null;

  return (
    <main className="sanctuary-home">
      {/* 1. 산사 새벽 히어로 배너 (음력 날짜 + 오늘의 한 줄 법구) */}
      <section className="dawn-hero-banner">
        <div className="dawn-hero-glow" aria-hidden="true" />
        <svg
          className="dawn-hero-mountain"
          viewBox="0 0 400 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 80 L0 52 Q65 24 135 46 T280 34 Q345 14 400 44 L400 80 Z"
            fill="#ebb14d"
          />
          <path
            d="M0 80 L0 64 Q100 38 200 58 T400 52 L400 80 Z"
            fill="#ffffff"
          />
        </svg>

        <div className="dawn-top-row">
          <span className="dawn-date-chip">
            <Moon size={12} color="#ebb14d" />
            <span>
              {myeongri.dateText} · {lunar.lunarText}
            </span>
          </span>
          {lunar.specialDayName && (
            <span className="dawn-holiday-chip">🪷 {lunar.specialDayName.split(' (')[0]}</span>
          )}
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <span
            style={{
              fontSize: 11.2,
              fontWeight: 700,
              color: '#f2ca79',
              letterSpacing: '0.03em',
              display: 'block',
              marginBottom: 4,
            }}
          >
            {t.homeDailyVerseLabel}
          </span>
          <div className="dawn-quote-box">
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-serif)',
                fontSize: 14.5,
                lineHeight: 1.6,
                color: '#ffffff',
                fontWeight: 700,
              }}
            >
              “{dailyPreviewVerse.verse}”
            </p>
            <span
              style={{
                display: 'block',
                marginTop: 6,
                fontSize: 11,
                color: '#d6e3dd',
                opacity: 0.9,
              }}
            >
              — {dailyPreviewVerse.source}
            </span>
          </div>
        </div>
      </section>

      {/* 2. 실시간 수행 위젯 2열 벤토 카드 (염주/연꽃 정원 · 음력/재일) */}
      <section className="bento-grid-2">
        <button type="button" className="bento-tile" onClick={onOpenPracticeTab}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <span className="bento-icon-circle" style={{ background: 'rgba(29, 71, 60, 0.1)', fontSize: 17 }}>
              {lotus.emoji}
            </span>
            <ChevronRight size={15} color="#768881" />
          </div>
          <div>
            <span style={{ fontSize: 11.2, color: 'var(--text-muted)', display: 'block' }}>
              {t.homeMalaTileTitle}
            </span>
            <strong
              style={{
                fontSize: 14.5,
                color: 'var(--cypress-deep)',
                fontFamily: 'var(--font-serif)',
                display: 'block',
                marginTop: 2,
              }}
            >
              {t.meritBeadsStat(practice.totalBeads)}
            </strong>
            <span style={{ fontSize: 11, color: 'var(--saffron-deep)', fontWeight: 600 }}>
              {lotusName} · {t.meritStreakStat(practice.currentStreak)}
            </span>
          </div>
        </button>

        <button type="button" className="bento-tile" onClick={onOpenCalendarTab}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <span className="bento-icon-circle" style={{ background: 'rgba(212, 130, 26, 0.14)' }}>
              <Calendar size={17} color="#b86d14" />
            </span>
            <ChevronRight size={15} color="#768881" />
          </div>
          <div>
            <span style={{ fontSize: 11.2, color: 'var(--text-muted)', display: 'block' }}>
              {t.homeLunarTileTitle}
            </span>
            <strong
              style={{
                fontSize: 14.5,
                color: 'var(--cypress-deep)',
                fontFamily: 'var(--font-serif)',
                display: 'block',
                marginTop: 2,
              }}
            >
              {lunar.lunarText}
            </strong>
            <span style={{ fontSize: 11, color: 'var(--terracotta)', fontWeight: 600 }}>
              {lunar.upcomingEventName.split(' (')[0]} D-{lunar.upcomingEventDday}
            </span>
          </div>
        </button>
      </section>

      {/* 3. 접이식 컴팩트 수행자 프로필 바 */}
      <section ref={profileSectionRef} className="profile-card">
        <div className="profile-summary-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
            <span
              className="bento-icon-circle"
              style={{ background: 'rgba(29, 71, 60, 0.09)', width: 32, height: 32 }}
            >
              <User size={15} color="#1d473c" />
            </span>
            <div style={{ minWidth: 0 }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block' }}>
                {t.homeProfileTitle}
              </span>
              {isProfileComplete ? (
                <strong
                  style={{
                    fontSize: 13.5,
                    color: 'var(--text-primary)',
                    display: 'block',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {user.name} · {localizeGender(user.gender, lang)} · {user.birthDate}
                </strong>
              ) : (
                <span style={{ fontSize: 12, color: 'var(--saffron-deep)', fontWeight: 600 }}>
                  {t.homeProfileUnset}
                </span>
              )}
            </div>
          </div>

          {isProfileComplete && (
            <button
              type="button"
              className="profile-edit-btn"
              onClick={() => setIsEditingProfile((prev) => !prev)}
            >
              {isEditingProfile ? t.homeProfileDone : t.homeProfileEdit}
            </button>
          )}
        </div>

        {isEditingProfile && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 11,
              paddingTop: 10,
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--cypress-deep)' }}>
                {t.nameLabel}
              </label>
              <input
                ref={nameInputRef}
                type="text"
                className="input-field"
                placeholder={t.namePlaceholder}
                value={user.name}
                onChange={handleNameChange}
                maxLength={24}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--cypress-deep)' }}>
                {t.genderLabel}
              </label>
              <div className="gender-pill-group" role="group" aria-label={t.genderAria}>
                <button
                  type="button"
                  className={`gender-pill-btn ${user.gender !== '여성' ? 'active' : ''}`}
                  onClick={() => onChangeUser({ ...user, gender: '남성' })}
                >
                  {t.genderMale}
                </button>
                <button
                  type="button"
                  className={`gender-pill-btn ${user.gender === '여성' ? 'active' : ''}`}
                  onClick={() => onChangeUser({ ...user, gender: '여성' })}
                >
                  {t.genderFemale}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--cypress-deep)' }}>
                {t.birthDateLabel}
              </label>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.35fr 1fr 1fr',
                  gap: 7,
                  width: '100%',
                }}
              >
                <select
                  className="input-field birth-select"
                  value={selectedYear}
                  onChange={(e) => handleBirthChange(e.target.value, selectedMonth, selectedDay)}
                  aria-label={t.yearAria}
                >
                  <option value="">{t.yearPlaceholder}</option>
                  {YEARS.map((y) => (
                    <option key={y} value={y}>
                      {t.formatYearOption(y)}
                    </option>
                  ))}
                </select>

                <select
                  className="input-field birth-select"
                  value={selectedMonth}
                  onChange={(e) => handleBirthChange(selectedYear, e.target.value, selectedDay)}
                  aria-label={t.monthAria}
                >
                  <option value="">{t.monthPlaceholder}</option>
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>
                      {t.formatMonthOption(m)}
                    </option>
                  ))}
                </select>

                <select
                  className="input-field birth-select"
                  value={selectedDay}
                  onChange={(e) => handleBirthChange(selectedYear, selectedMonth, e.target.value)}
                  aria-label={t.dayAria}
                >
                  <option value="">{t.dayPlaceholder}</option>
                  {days.map((d) => (
                    <option key={d} value={d}>
                      {t.formatDayOption(d)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {validationMessage && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(198, 93, 59, 0.1)',
              border: '1px solid rgba(198, 93, 59, 0.34)',
              borderRadius: 12,
              padding: '9px 11px',
              fontSize: 12.5,
              color: '#9c3d22',
              fontWeight: 600,
            }}
          >
            <AlertCircle size={15} style={{ flexShrink: 0 }} />
            <span>{validationMessage}</span>
          </div>
        )}

        {photoError && (
          <p style={{ margin: 0, fontSize: 12.2, color: '#9c3d22', textAlign: 'center', fontWeight: 600 }}>
            {photoError}
          </p>
        )}
      </section>

      {/* 4. 가로형 마음 거울 스캔 런처 섹션 */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, paddingLeft: 2 }}>
          <Sparkles size={14} color="#d4821a" />
          <strong style={{ fontSize: 13.5, fontFamily: 'var(--font-serif)', color: 'var(--cypress-deep)' }}>
            {t.homeStartSectionTitle}
          </strong>
        </div>

        <button
          type="button"
          className="scan-launcher-hero"
          onClick={() => validateAndProceed(onStartCamera)}
          disabled={isPhotoAnalyzing}
        >
          <div className="scan-launcher-emblem">
            <Camera size={24} color="#ffffff" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <strong style={{ display: 'block', fontSize: 15.5, lineHeight: 1.3 }}>
              {t.btnStartScan}
            </strong>
            <span style={{ display: 'block', fontSize: 11.8, color: '#fff3dc', marginTop: 3, lineHeight: 1.35 }}>
              {t.homeCameraCardSub}
            </span>
          </div>
          <ChevronRight size={20} color="#fff3dc" style={{ flexShrink: 0 }} />
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />

        <div className="scan-sub-grid">
          <button
            type="button"
            className="scan-sub-card"
            onClick={() => validateAndProceed(() => fileInputRef.current?.click())}
            disabled={isPhotoAnalyzing}
          >
            <ImagePlus size={16} color="#d4821a" style={{ flexShrink: 0 }} />
            <span>{isPhotoAnalyzing ? t.btnAnalyzing : t.btnUploadPhoto}</span>
          </button>

          <button
            type="button"
            className="scan-sub-card"
            onClick={() => validateAndProceed(onNoScan)}
            disabled={isPhotoAnalyzing}
          >
            <BookOpen size={16} color="#1d473c" style={{ flexShrink: 0 }} />
            <span>{t.btnNoScan}</span>
          </button>
        </div>
      </section>

      {/* 5. 즉석 사찰 종소리(싱잉볼 · 목탁) 미니 바 */}
      <section className="quick-sound-bar">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, color: 'var(--cypress-deep)' }}>
          <Volume2 size={15} color="#c65d3b" />
          <span>{t.homeSoundBarTitle}</span>
        </div>
        <div style={{ display: 'inline-flex', gap: 6 }}>
          <button
            type="button"
            className="sound-chip-btn"
            onClick={() => playSingingBowl(4.6, 216)}
          >
            🔔 {t.meditationBtnBowl}
          </button>
          <button
            type="button"
            className="sound-chip-btn"
            onClick={() => playMoktak(1.0)}
          >
            🪵 {t.meditationBtnMoktak}
          </button>
        </div>
      </section>

      {/* 6. 개인정보 기기 내 안전 처리 안내 */}
      <div
        style={{
          fontSize: 11.2,
          lineHeight: 1.5,
          color: 'var(--text-muted)',
          textAlign: 'center',
          paddingTop: 2,
        }}
      >
        <ShieldCheck
          size={13}
          color="#1d473c"
          style={{ display: 'inline-block', verticalAlign: '-2px', marginRight: 4 }}
        />
        <span>{t.privacyLine1}</span>
      </div>
    </main>
  );
};
