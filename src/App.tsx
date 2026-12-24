import { useMemo, useState, useCallback, useEffect, useRef } from 'react';
import {
  Settings,
  Globe,
  ChevronDown,
  Home,
  ScanFace,
  Sparkles,
  CalendarDays,
  Check,
} from 'lucide-react';
import {
  AppSettings,
  DharmaResultData,
  FaceMetrics,
  LanguageCode,
  PracticeProgress,
  UserProfile,
} from './types/dharma';
import { getMyeongriDay } from './lib/myeongri';
import { getLunarDayInfo } from './lib/lunarCalendar';
import {
  extractFaceMetrics,
  getImageFaceLandmarker,
} from './lib/faceAnalyzer';
import {
  generateDharma,
  generateLocalDharma,
  createNoScanMetrics,
} from './lib/dharmaGenerator';
import {
  LANGUAGE_OPTIONS,
  UI_TEXT,
  detectInitialLanguage,
  saveLanguage,
} from './lib/i18n';
import {
  completeTodayMerit,
  loadPracticeProgress,
  rollOneMalaBead,
} from './lib/practiceStorage';
import { LandingView } from './components/LandingView';
import { CameraScanner } from './components/CameraScanner';
import { DharmaResult } from './components/DharmaResult';
import { PracticeHubView } from './components/PracticeHubView';
import { CalendarHubView } from './components/CalendarHubView';
import { SettingsModal } from './components/SettingsModal';
import { LotusEmblem } from './components/LotusEmblem';

type AppTab = 'home' | 'scan' | 'practice' | 'calendar';
type AppStep = 'landing' | 'scanning' | 'generating' | 'result';

const SETTINGS_KEY = 'budda2you_settings_v1';
const USER_PROFILE_KEY = 'budda2you_user_profile_v1';

const LANG_FULL_NAMES: Record<LanguageCode, string> = {
  ko: '한국어',
  en: 'English',
  es: 'Español',
  fr: 'Français',
  ru: 'Русский',
};

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        engine: parsed.engine === 'gemini' ? 'gemini' : 'local',
        geminiApiKey: typeof parsed.geminiApiKey === 'string' ? parsed.geminiApiKey : '',
        geminiModel:
          typeof parsed.geminiModel === 'string' && parsed.geminiModel
            ? parsed.geminiModel
            : 'gemini-2.5-flash',
      };
    }
  } catch {
    // ignore
  }
  return {
    engine: 'local',
    geminiApiKey: '',
    geminiModel: 'gemini-2.5-flash',
  };
}

function loadUserProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(USER_PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        name: typeof parsed.name === 'string' ? parsed.name : '',
        gender: parsed.gender === '여성' ? '여성' : '남성',
        birthDate: typeof parsed.birthDate === 'string' ? parsed.birthDate : '',
      };
    }
  } catch {
    // ignore
  }
  return {
    name: '',
    gender: '남성',
    birthDate: '',
  };
}

function createImageThumbnail(img: HTMLImageElement): string | undefined {
  const size = 260;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return undefined;
  const minSide = Math.min(img.naturalWidth, img.naturalHeight);
  const sx = (img.naturalWidth - minSide) / 2;
  const sy = (img.naturalHeight - minSide) / 2;
  ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
  return canvas.toDataURL('image/jpeg', 0.85);
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => detectInitialLanguage());
  const t = UI_TEXT[lang];
  const myeongri = useMemo(() => getMyeongriDay(new Date(), lang), [lang]);
  const lunar = useMemo(() => getLunarDayInfo(new Date(), lang), [lang]);

  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [step, setStep] = useState<AppStep>('landing');
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [user, setUser] = useState<UserProfile>(() => loadUserProfile());
  const [practice, setPractice] = useState<PracticeProgress>(() => loadPracticeProgress());
  const [showSettings, setShowSettings] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [forceExpandProfile, setForceExpandProfile] = useState(false);

  const [activeScanMode, setActiveScanMode] = useState<'camera' | 'photo' | 'no-scan'>('camera');
  const [result, setResult] = useState<DharmaResultData | null>(null);
  const [isPhotoAnalyzing, setIsPhotoAnalyzing] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);

  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_TEXT[lang].appTitle;
  }, [lang]);

  // 언어 팝오버 바깥 클릭 시 닫기
  useEffect(() => {
    if (!showLangMenu) return;
    const onDown = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setShowLangMenu(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [showLangMenu]);

  const handleLangChange = (nextLang: LanguageCode) => {
    setLang(nextLang);
    saveLanguage(nextLang);
    setShowLangMenu(false);
    setPhotoError(null);

    if (step === 'result' && result) {
      const nextMyeongri = getMyeongriDay(new Date(), nextLang);
      const regenerated = generateLocalDharma(
        result.user,
        result.metrics,
        nextMyeongri,
        result.scanMode,
        nextLang,
        false
      );
      setResult(regenerated);
    }
  };

  const handleUserChange = (next: UserProfile) => {
    setUser(next);
    try {
      localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleSaveSettings = (next: AppSettings) => {
    setSettings(next);
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleCompleteMerit = useCallback(() => {
    const updated = completeTodayMerit(myeongri.isoDate);
    setPractice(updated);
  }, [myeongri.isoDate]);

  const handleRollBead = useCallback(() => {
    const updated = rollOneMalaBead();
    setPractice(updated);
  }, []);

  const runDharmaGeneration = useCallback(
    async (metrics: FaceMetrics, scanMode: 'camera' | 'photo' | 'no-scan') => {
      setActiveTab('scan');
      setActiveScanMode(scanMode);
      setStep('generating');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      const minDelay = new Promise((r) => setTimeout(r, 1200));
      const [generated] = await Promise.all([
        generateDharma(user, metrics, myeongri, settings, scanMode, lang),
        minDelay,
      ]);

      setResult(generated);
      setStep('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [lang, myeongri, settings, user]
  );

  const handleCameraComplete = useCallback(
    (metrics: FaceMetrics) => {
      void runDharmaGeneration(metrics, 'camera');
    },
    [runDharmaGeneration]
  );

  const handleUploadPhoto = useCallback(
    async (file: File) => {
      const curT = UI_TEXT[lang];
      setPhotoError(null);
      setIsPhotoAnalyzing(true);
      try {
        const objectUrl = URL.createObjectURL(file);
        const img = new Image();
        img.src = objectUrl;
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error(curT.errPhotoLoad));
        });

        const landmarker = await getImageFaceLandmarker();
        const detected = landmarker.detect(img);
        URL.revokeObjectURL(objectUrl);

        if (!detected.faceLandmarks || detected.faceLandmarks.length === 0) {
          setPhotoError(curT.errPhotoNoFace);
          setActiveTab('home');
          setStep('landing');
          return;
        }

        const thumb = createImageThumbnail(img);
        const metrics = extractFaceMetrics(
          detected.faceLandmarks[0],
          detected.faceBlendshapes?.[0]?.categories,
          img.naturalWidth,
          img.naturalHeight,
          thumb
        );
        await runDharmaGeneration(metrics, 'photo');
      } catch (err) {
        setPhotoError(err instanceof Error ? err.message : curT.errPhotoAnalyze);
        setActiveTab('home');
        setStep('landing');
      } finally {
        setIsPhotoAnalyzing(false);
      }
    },
    [lang, runDharmaGeneration]
  );

  const handleNoScan = useCallback(() => {
    setPhotoError(null);
    const noScanMetrics = createNoScanMetrics();
    void runDharmaGeneration(noScanMetrics, 'no-scan');
  }, [runDharmaGeneration]);

  const handleTabSelect = (tab: AppTab) => {
    setPhotoError(null);
    setForceExpandProfile(false);
    if (tab === 'home') {
      setActiveTab('home');
      setStep('landing');
      return;
    }
    if (tab === 'practice') {
      setActiveTab('practice');
      setStep('landing');
      return;
    }
    if (tab === 'calendar') {
      setActiveTab('calendar');
      setStep('landing');
      return;
    }
    if (tab === 'scan') {
      if (result) {
        setActiveTab('scan');
        setStep('result');
      } else if (user.name.trim() && user.birthDate) {
        setActiveTab('scan');
        setStep('scanning');
      } else {
        setActiveTab('home');
        setStep('landing');
        setForceExpandProfile(true);
      }
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step, activeTab]);

  const currentLangShort =
    LANGUAGE_OPTIONS.find((opt) => opt.code === lang)?.label || '한글';
  const hideBottomNav = step === 'scanning' || step === 'generating';

  return (
    <div className={`app-shell ${hideBottomNav ? 'no-bottom-nav' : ''}`}>
      {/* 에디토리얼 산사 상단 헤더 (글로브 언어 선택 드롭다운 + 스택 브랜드) */}
      <header className="sanctuary-topbar">
        <button
          type="button"
          className="brand-stack-btn"
          onClick={() => handleTabSelect('home')}
        >
          <LotusEmblem size={32} />
          <span className="brand-stack-text">
            <span className="brand-main-name">{t.appBrandName}</span>
            <span className="brand-sub-tag">{t.appTagline}</span>
          </span>
        </button>

        <div className="topbar-right" ref={langMenuRef}>
          <button
            type="button"
            className="lang-dropdown-btn"
            onClick={() => setShowLangMenu((prev) => !prev)}
            aria-label={t.languageAria}
            aria-expanded={showLangMenu}
          >
            <Globe size={14} color="#1d473c" />
            <span>{currentLangShort}</span>
            <ChevronDown size={13} color="#768881" />
          </button>

          {showLangMenu && (
            <div className="lang-popover" role="menu">
              {LANGUAGE_OPTIONS.map((opt) => {
                const isActive = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    role="menuitem"
                    className={`lang-popover-item ${isActive ? 'active' : ''}`}
                    onClick={() => handleLangChange(opt.code)}
                  >
                    <span>{LANG_FULL_NAMES[opt.code]}</span>
                    {isActive && <Check size={14} />}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            className="icon-btn"
            onClick={() => setShowSettings(true)}
            aria-label={t.settingsAria}
            title={t.settingsAria}
          >
            <Settings size={16} />
          </button>
        </div>
      </header>

      {/* 메인 콘텐츠 영역 */}
      {step === 'scanning' ? (
        <CameraScanner
          lang={lang}
          userName={user.name}
          onComplete={handleCameraComplete}
          onCancel={() => {
            setActiveTab('home');
            setStep('landing');
          }}
          onUploadPhoto={handleUploadPhoto}
          onTryDemo={handleNoScan}
        />
      ) : step === 'generating' ? (
        <main className="analyzing-view">
          <div className="spinner-dharma">
            <LotusEmblem size={32} />
          </div>
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 20,
                color: 'var(--cypress-deep)',
                margin: '0 0 8px',
                lineHeight: 1.38,
              }}
            >
              {t.generatingTitle}
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: 13.5,
                lineHeight: 1.65,
                color: 'var(--text-secondary)',
              }}
            >
              {activeScanMode === 'no-scan'
                ? t.generatingDescNoScan(user.name)
                : t.generatingDescScan(user.name)}
              <br />
              {t.generatingDescLine2}
            </p>
          </div>
        </main>
      ) : step === 'result' && result ? (
        <DharmaResult
          lang={lang}
          result={result}
          practice={practice}
          onCompleteMerit={handleCompleteMerit}
          onRescan={() => (activeScanMode === 'no-scan' ? handleNoScan() : setStep('scanning'))}
          onGoHome={() => handleTabSelect('home')}
        />
      ) : activeTab === 'practice' ? (
        <PracticeHubView
          lang={lang}
          lunar={lunar}
          practice={practice}
          onRollBead={handleRollBead}
        />
      ) : activeTab === 'calendar' ? (
        <CalendarHubView lang={lang} myeongri={myeongri} lunar={lunar} />
      ) : (
        <LandingView
          lang={lang}
          myeongri={myeongri}
          lunar={lunar}
          practice={practice}
          user={user}
          onChangeUser={handleUserChange}
          onStartCamera={() => {
            setPhotoError(null);
            setActiveTab('scan');
            setStep('scanning');
          }}
          onUploadPhoto={handleUploadPhoto}
          onNoScan={handleNoScan}
          onOpenPracticeTab={() => handleTabSelect('practice')}
          onOpenCalendarTab={() => handleTabSelect('calendar')}
          isPhotoAnalyzing={isPhotoAnalyzing}
          photoError={photoError}
          forceExpandProfile={forceExpandProfile}
        />
      )}

      {/* 플로팅 4탭 산사 하단 네비게이션 */}
      {!hideBottomNav && (
        <nav className="bottom-nav-wrap" aria-label="Main navigation">
          <div className="bottom-nav">
            <button
              type="button"
              className={`bottom-nav-item ${activeTab === 'home' && step === 'landing' ? 'active' : ''}`}
              onClick={() => handleTabSelect('home')}
            >
              <Home size={19} />
              <span>{t.tabHome}</span>
            </button>

            <button
              type="button"
              className={`bottom-nav-item ${activeTab === 'scan' || step === 'result' ? 'active' : ''}`}
              onClick={() => handleTabSelect('scan')}
            >
              <ScanFace size={19} />
              <span>{t.tabScan}</span>
            </button>

            <button
              type="button"
              className={`bottom-nav-item ${activeTab === 'practice' && step === 'landing' ? 'active' : ''}`}
              onClick={() => handleTabSelect('practice')}
            >
              <Sparkles size={19} />
              <span>{t.tabPractice}</span>
            </button>

            <button
              type="button"
              className={`bottom-nav-item ${activeTab === 'calendar' && step === 'landing' ? 'active' : ''}`}
              onClick={() => handleTabSelect('calendar')}
            >
              <CalendarDays size={19} />
              <span>{t.tabCalendar}</span>
            </button>
          </div>
        </nav>
      )}

      {showSettings && (
        <SettingsModal
          lang={lang}
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
