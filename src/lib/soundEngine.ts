/**
 * Web Audio API 기반 사찰 싱잉볼(Singing Bowl) & 목탁(Moktak) 사운드 합성 엔진
 * 외부 오디오 파일 없이 모든 브라우저/모바일 웹뷰에서 맑고 따뜻하게 울립니다.
 */

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

/**
 * 맑고 긴 여운이 남는 티베트/사찰 싱잉볼 공명음 재생
 */
export function playSingingBowl(durationSec = 5.2, baseFreq = 216): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.32, now + 0.04);
  master.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);
  master.connect(ctx.destination);

  // 싱잉볼 특유의 배음 구조 (기음 + 미세 디튠 비팅 + 고차 배음)
  const partials = [
    { ratio: 1.0, gain: 0.55, decay: durationSec },
    { ratio: 1.0045, gain: 0.35, decay: durationSec * 0.92 },
    { ratio: 2.756, gain: 0.22, decay: durationSec * 0.65 },
    { ratio: 2.764, gain: 0.14, decay: durationSec * 0.6 },
    { ratio: 5.404, gain: 0.08, decay: durationSec * 0.38 },
  ];

  partials.forEach((p) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq * p.ratio, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(p.gain, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0005, now + p.decay);

    osc.connect(g);
    g.connect(master);

    osc.start(now);
    osc.stop(now + p.decay + 0.05);
  });
}

/**
 * 한국 사찰 목탁(木鐸)의 맑고 속이 빈 나무 타격음 재생
 */
export function playMoktak(pitchScale = 1.0): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.55, now);
  master.connect(ctx.destination);

  // 속이 빈 박달나무 공명음 (주요 포먼트 2개)
  const bodyOsc1 = ctx.createOscillator();
  const bodyGain1 = ctx.createGain();
  bodyOsc1.type = 'sine';
  bodyOsc1.frequency.setValueAtTime(620 * pitchScale, now);
  bodyOsc1.frequency.exponentialRampToValueAtTime(565 * pitchScale, now + 0.18);
  bodyGain1.gain.setValueAtTime(0.001, now);
  bodyGain1.gain.linearRampToValueAtTime(0.62, now + 0.004);
  bodyGain1.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);

  const bodyOsc2 = ctx.createOscillator();
  const bodyGain2 = ctx.createGain();
  bodyOsc2.type = 'triangle';
  bodyOsc2.frequency.setValueAtTime(1180 * pitchScale, now);
  bodyOsc2.frequency.exponentialRampToValueAtTime(980 * pitchScale, now + 0.09);
  bodyGain2.gain.setValueAtTime(0.001, now);
  bodyGain2.gain.linearRampToValueAtTime(0.28, now + 0.003);
  bodyGain2.gain.exponentialRampToValueAtTime(0.0008, now + 0.11);

  // 나무 채가 부딪히는 짧은 클릭 트랜지언트
  const clickOsc = ctx.createOscillator();
  const clickGain = ctx.createGain();
  clickOsc.type = 'sine';
  clickOsc.frequency.setValueAtTime(2400 * pitchScale, now);
  clickOsc.frequency.exponentialRampToValueAtTime(850 * pitchScale, now + 0.025);
  clickGain.gain.setValueAtTime(0.24, now);
  clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);

  bodyOsc1.connect(bodyGain1);
  bodyGain1.connect(master);
  bodyOsc2.connect(bodyGain2);
  bodyGain2.connect(master);
  clickOsc.connect(clickGain);
  clickGain.connect(master);

  bodyOsc1.start(now);
  bodyOsc2.start(now);
  clickOsc.start(now);

  bodyOsc1.stop(now + 0.25);
  bodyOsc2.stop(now + 0.14);
  clickOsc.stop(now + 0.04);
}
