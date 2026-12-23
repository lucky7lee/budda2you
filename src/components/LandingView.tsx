import React, { useRef, useState, useEffect } from 'react';
import {
  Camera,
  ImagePlus,
  ShieldCheck,
  Calendar,
  User,
  Users,
  BookOpen,
  AlertCircle,
  Moon,
} from 'lucide-react';
import {
  LanguageCode,
  LunarDayInfo,
  MyeongriDay,
  PracticeProgress,
  UserProfile,
} from '../types/dharma';
import { UI_TEXT } from '../lib/i18n';
import { LotusEmblem } from './LotusEmblem';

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
  isPhotoAnalyzing: boolean;
  photoError: string | null;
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
  isPhotoAnalyzing,
  photoError,
}) => {
  const t = UI_TEXT[lang];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [validationErrorKey, setValidationErrorKey] = useState<'name' | 'birth' | null>(null);

  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedDay, setSelectedDay] = useState('');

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

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValidationErrorKey(null);
    onChangeUser({ ...user, name: e.target.value });
  };

  const handleGenderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChangeUser({ ...user, gender: e.target.value as '남성' | '여성' });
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
      setValidationErrorKey('name');
      nameInputRef.current?.focus();
      return;
    }
    if (!selectedYear || !selectedMonth || !selectedDay || !user.birthDate) {
      setValidationErrorKey('birth');
      return;
    }
    setValidationErrorKey(null);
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
    <main className="landing-wrap" style={{ gap: 18 }}>
      {/* 상단 양력/음력 날짜 및 불교 히어로 헤더 */}
      <div style={{ textAlign: 'center', marginTop: 4 }}>
        <div className="day-badge" style={{ marginBottom: 12 }}>
          <Moon size={13} color="#b58126" style={{ flexShrink: 0 }} />
          <span>{t.todayBadge(myeongri.dateText, lunar.lunarText)}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}>
          <LotusEmblem size={44} />
        </div>

        <h1 className="hero-title" style={{ fontSize: lang === 'ko' ? 30 : 27, margin: '2px 0 3px' }}>
          {t.appBrandName}
        </h1>
        <p className="hero-tagline">
          <span className="hero-tagline-dot" aria-hidden="true" />
          <span>{t.appTagline}</span>
          <span className="hero-tagline-dot" aria-hidden="true" />
        </p>
        <p className="hero-sub">
          {t.heroSubLine1}
          <br />
          {t.heroSubLine2}
        </p>

        {lunar.specialDayName && (
          <div className="practice-mini-pill" style={{ background: 'rgba(184, 83, 63, 0.1)', borderColor: 'rgba(184, 83, 63, 0.3)', color: '#8f3929' }}>
            <span>🪷 {lunar.specialDayName}</span>
          </div>
        )}

        {practice.totalBeads > 0 && (
          <div>
            <span className="practice-mini-pill">
              📿 {t.practicePreviewBadge(practice.totalBeads, practice.currentStreak)}
            </span>
          </div>
        )}

        <div className="lotus-divider" aria-hidden="true">
          <LotusEmblem size={16} />
        </div>
      </div>

      {/* 정보 입력 및 스캔 시작 카드 (unse와 동일한 입력/스캔 작동 방식) */}
      <div className="sanctuary-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(96px, 112px)',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
            <label
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--jade-deep)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <User size={15} style={{ flexShrink: 0 }} />
              <span>{t.nameLabel}</span>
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
            <label
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--jade-deep)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Users size={15} style={{ flexShrink: 0 }} />
              <span>{t.genderLabel}</span>
            </label>
            <select
              className="input-field birth-select"
              value={user.gender || '남성'}
              onChange={handleGenderChange}
              aria-label={t.genderAria}
              style={{ padding: '12px 24px 12px 10px', height: '100%' }}
            >
              <option value="남성">{t.genderMale}</option>
              <option value="여성">{t.genderFemale}</option>
            </select>
          </div>
        </div>

        {/* 생년월일 선택 (년, 월, 일) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--jade-deep)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Calendar size={15} style={{ flexShrink: 0 }} />
            <span>{t.birthDateLabel}</span>
          </label>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(92px, 114px) minmax(78px, 90px) minmax(72px, 84px)',
              gap: 8,
              maxWidth: '100%',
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

        {validationMessage && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(184, 83, 63, 0.12)',
              border: '1px solid rgba(184, 83, 63, 0.36)',
              borderRadius: 12,
              padding: '10px 12px',
              fontSize: 13,
              color: '#8f3929',
              fontWeight: 500,
            }}
          >
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{validationMessage}</span>
          </div>
        )}

        {photoError && (
          <p
            style={{
              margin: 0,
              fontSize: 12.5,
              color: '#8f3929',
              textAlign: 'center',
              fontWeight: 500,
            }}
          >
            {photoError}
          </p>
        )}

        {/* 메인 카메라 얼굴 스캔 버튼 */}
        <button
          type="button"
          className="btn-temple"
          onClick={() => validateAndProceed(onStartCamera)}
          disabled={isPhotoAnalyzing}
          style={{ marginTop: 4, fontSize: lang === 'ko' ? 16 : 14.5, padding: '15px 14px' }}
        >
          <Camera size={20} style={{ flexShrink: 0 }} />
          <span>{t.btnStartScan}</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button
            type="button"
            className="btn-gold-outline"
            onClick={() => validateAndProceed(() => fileInputRef.current?.click())}
            disabled={isPhotoAnalyzing}
            style={{ padding: '12px 8px', fontSize: 13, lineHeight: 1.25 }}
          >
            <ImagePlus size={16} style={{ flexShrink: 0 }} />
            <span>{isPhotoAnalyzing ? t.btnAnalyzing : t.btnUploadPhoto}</span>
          </button>

          <button
            type="button"
            className="btn-ghost"
            onClick={() => validateAndProceed(onNoScan)}
            disabled={isPhotoAnalyzing}
            style={{ padding: '12px 8px', fontSize: 13, lineHeight: 1.25 }}
          >
            <BookOpen size={15} style={{ flexShrink: 0 }} />
            <span>{t.btnNoScan}</span>
          </button>
        </div>
      </div>

      {/* 하단 보안 안내 */}
      <div
        style={{
          fontSize: 11.6,
          lineHeight: 1.55,
          color: 'var(--text-muted)',
          textAlign: 'center',
          marginTop: 'auto',
          paddingTop: 8,
          paddingBottom: 4,
        }}
      >
        <div>
          <ShieldCheck
            size={14}
            color="#296254"
            style={{
              display: 'inline-block',
              verticalAlign: '-2.5px',
              marginRight: 5,
            }}
          />
          <span>{t.privacyLine1}</span>
        </div>
        <div>{t.privacyLine2}</div>
      </div>
    </main>
  );
};
