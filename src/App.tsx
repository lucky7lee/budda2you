import { useMemo, useState, useCallback, useEffect } from 'react';
import { Settings } from 'lucide-react';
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
} from './lib/practiceStorage';
import { LandingView } from './components/LandingView';
import { CameraScanner } from './components/CameraScanner';
import { DharmaResult } from './components/DharmaResult';
import { SettingsModal } from './components/SettingsModal';
import { LotusEmblem } from './components/LotusEmblem';

type AppStep = 'landing' | 'scanning' | 'generating' | 'result';

const SETTINGS_KEY = 'budda2you_settings_v1';
const USER_PROFILE_KEY = 'budda2you_user_profile_v1';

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

  const [step, setStep] = useState<AppStep>('landing');
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [user, setUser] = useState<UserProfile>(() => loadUserProfile());
  const [practice, setPractice] = useState<PracticeProgress>(() => loadPracticeProgress());
  const [showSettings, setShowSettings] = useState(false);

  const [activeScanMode, setActiveScanMode] = useState<'camera' | 'photo' | 'no-scan'>('camera');
  const [result, setResult] = useState<DharmaResultData | null>(null);
  const [isPhotoAnalyzing, setIsPhotoAnalyzing] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_TEXT[lang].appTitle;
  }, [lang]);

  const handleLangChange = (nextLang: LanguageCode) => {
    setLang(nextLang);
    saveLanguage(nextLang);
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

  const runDharmaGeneration = useCallback(
    async (metrics: FaceMetrics, scanMode: 'camera' | 'photo' | 'no-scan') => {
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

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  return (
    <div className="app-shell">
      <header className="top-bar">
        <button
          type="button"
          className="brand-pill"
          onClick={() => {
            setPhotoError(null);
            setStep('landing');
          }}
        >
          <LotusEmblem size={22} />
          <span className="brand-pill-text">{t.appShortTitle}</span>
        </button>

        <div className="top-bar-actions">
          <div className="lang-btn-group" role="group" aria-label={t.languageAria}>
            {LANGUAGE_OPTIONS.map((opt) => {
              const isActive = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  className={`lang-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleLangChange(opt.code)}
                  aria-pressed={isActive}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="icon-btn top-settings-btn"
            onClick={() => setShowSettings(true)}
            aria-label={t.settingsAria}
            title={t.settingsAria}
          >
            <Settings size={17} />
          </button>
        </div>
      </header>

      {step === 'landing' && (
        <LandingView
          lang={lang}
          myeongri={myeongri}
          lunar={lunar}
          practice={practice}
          user={user}
          onChangeUser={handleUserChange}
          onStartCamera={() => {
            setPhotoError(null);
            setStep('scanning');
          }}
          onUploadPhoto={handleUploadPhoto}
          onNoScan={handleNoScan}
          isPhotoAnalyzing={isPhotoAnalyzing}
          photoError={photoError}
        />
      )}

      {step === 'scanning' && (
        <CameraScanner
          lang={lang}
          userName={user.name}
          onComplete={handleCameraComplete}
          onCancel={() => setStep('landing')}
          onUploadPhoto={handleUploadPhoto}
          onTryDemo={handleNoScan}
        />
      )}

      {step === 'generating' && (
        <main className="analyzing-view">
          <div className="spinner-dharma">
            <LotusEmblem size={30} />
          </div>
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 20,
                color: 'var(--jade-deep)',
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
      )}

      {step === 'result' && result && (
        <DharmaResult
          lang={lang}
          result={result}
          practice={practice}
          onCompleteMerit={handleCompleteMerit}
          onRescan={() => (activeScanMode === 'no-scan' ? handleNoScan() : setStep('scanning'))}
          onGoHome={() => setStep('landing')}
        />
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
