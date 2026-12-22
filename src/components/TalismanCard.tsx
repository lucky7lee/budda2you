import React, { useState } from 'react';
import { Download, Share2, Check } from 'lucide-react';
import { LanguageCode } from '../types/dharma';
import { UI_TEXT } from '../lib/i18n';
import { LotusEmblem } from './LotusEmblem';

interface TalismanCardProps {
  lang: LanguageCode;
  userName: string;
  dateText: string;
  lunarText: string;
  phrase: string;
  sub: string;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export const TalismanCard: React.FC<TalismanCardProps> = ({
  lang,
  userName,
  dateText,
  lunarText,
  phrase,
  sub,
}) => {
  const t = UI_TEXT[lang];
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleDownloadImage = () => {
    const w = 900;
    const h = 1120;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background deep temple jade gradient
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#225245');
    bgGrad.addColorStop(0.55, '#17382f');
    bgGrad.addColorStop(1, '#1c2b28');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle radial halo behind lotus
    const halo = ctx.createRadialGradient(w / 2, 290, 20, w / 2, 290, 280);
    halo.addColorStop(0, 'rgba(243, 215, 143, 0.24)');
    halo.addColorStop(1, 'rgba(243, 215, 143, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    // Double antique gold border
    ctx.strokeStyle = '#d4a243';
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, w - 72, h - 72);
    ctx.strokeStyle = 'rgba(243, 215, 143, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(54, 54, w - 108, h - 108);

    // Top date
    ctx.fillStyle = '#e7cf93';
    ctx.font = '500 26px "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${dateText} · ${lunarText}`, w / 2, 130);

    // Lotus emblem drawing
    ctx.save();
    ctx.translate(w / 2, 265);
    ctx.strokeStyle = '#f3d78f';
    ctx.lineWidth = 3;
    const angles = [-0.62, -0.32, 0, 0.32, 0.62];
    angles.forEach((a, idx) => {
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, 40);
      ctx.quadraticCurveTo(idx === 2 ? 36 : 26, -15, 0, idx === 2 ? -78 : -58);
      ctx.quadraticCurveTo(idx === 2 ? -36 : -26, -15, 0, 40);
      ctx.fillStyle = idx === 2 ? 'rgba(255, 249, 232, 0.92)' : 'rgba(212, 162, 67, 0.42)';
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
    ctx.restore();

    // Red stamp badge
    ctx.strokeStyle = '#e07b66';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(w / 2 - 76, 360, 152, 44);
    ctx.fillStyle = '#f8b4a6';
    ctx.font = '700 22px "Gowun Batang", serif';
    ctx.fillText(lang === 'ko' ? '자비 · 평온' : 'PEACE · LOTUS', w / 2, 390);

    // Main blessing phrase
    ctx.fillStyle = '#fff9ea';
    ctx.font = '700 44px "Gowun Batang", Georgia, serif';
    const lines = wrapCanvasText(ctx, `“${phrase}”`, w - 180);
    const startY = 520 - ((lines.length - 1) * 32);
    lines.forEach((line, idx) => {
      ctx.fillText(line, w / 2, startY + idx * 68);
    });

    // Sub blessing
    ctx.fillStyle = '#dfd4be';
    ctx.font = '400 26px "Noto Sans KR", sans-serif';
    const subLines = wrapCanvasText(ctx, sub, w - 180);
    const subStartY = startY + lines.length * 68 + 44;
    subLines.forEach((line, idx) => {
      ctx.fillText(line, w / 2, subStartY + idx * 42);
    });

    // Footer
    ctx.strokeStyle = 'rgba(212, 162, 67, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(220, h - 185);
    ctx.lineTo(w - 220, h - 185);
    ctx.stroke();

    ctx.fillStyle = '#f3d78f';
    ctx.font = '600 24px "Gowun Batang", serif';
    const footerName = userName
      ? lang === 'ko'
        ? `${userName}님의 오늘을 비추는 마음의 거울`
        : `Mirror of Mind · For ${userName}`
      : t.appTitle;
    ctx.fillText(footerName, w / 2, h - 130);

    ctx.fillStyle = 'rgba(231, 207, 147, 0.72)';
    ctx.font = '400 20px "Noto Sans KR", sans-serif';
    ctx.fillText(t.appTitle, w / 2, h - 88);

    const link = document.createElement('a');
    link.download = `budda2you-blessing-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast(t.savedToast);
  };

  const handleShareOrCopy = async () => {
    const shareText = `[${t.appTitle}]\n“${phrase}”\n${sub}\n(${dateText} · ${lunarText})`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: t.appTitle,
          text: shareText,
        });
        return;
      } catch {
        // user cancelled or unavailable -> fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      showToast(t.copiedToast);
    } catch {
      showToast(t.copiedToast);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        style={{
          fontSize: 12,
          fontWeight: 700,
          color: 'var(--jade-deep)',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <span>🪷</span>
        <span>{t.talismanSectionLabel}</span>
      </div>

      <div className="talisman-scroll">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
          <LotusEmblem size={34} />
        </div>
        <div style={{ marginBottom: 10 }}>
          <span className="talisman-seal">{lang === 'ko' ? '자비 · 평온' : 'PEACE · LOTUS'}</span>
        </div>
        <p
          style={{
            margin: '0 0 10px',
            fontFamily: 'var(--font-serif)',
            fontSize: 'calc(18px * var(--fortune-font-scale, 1))',
            lineHeight: 1.55,
            fontWeight: 700,
            color: '#fff9ea',
            wordBreak: 'keep-all',
          }}
        >
          “{phrase}”
        </p>
        <p
          style={{
            margin: 0,
            fontSize: 'calc(12.2px * var(--fortune-font-scale, 1))',
            lineHeight: 1.55,
            color: '#dfd5c0',
          }}
        >
          {sub}
        </p>
        <div
          style={{
            marginTop: 12,
            paddingTop: 9,
            borderTop: '1px solid rgba(212, 162, 67, 0.3)',
            fontSize: 11,
            color: '#e6ce94',
          }}
        >
          {dateText} · {lunarText}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <button
          type="button"
          className="btn-gold-outline"
          onClick={handleDownloadImage}
          style={{ padding: '11px 10px', fontSize: 12.8 }}
        >
          <Download size={15} style={{ flexShrink: 0 }} />
          <span>{t.btnSaveTalisman}</span>
        </button>

        <button
          type="button"
          className="btn-ghost"
          onClick={handleShareOrCopy}
          style={{ padding: '11px 10px', fontSize: 12.8 }}
        >
          <Share2 size={15} style={{ flexShrink: 0 }} />
          <span>{t.btnShareTalisman}</span>
        </button>
      </div>

      {toast && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            padding: '8px 12px',
            borderRadius: 10,
            background: 'rgba(41, 98, 84, 0.12)',
            color: 'var(--jade-deep)',
            fontSize: 12.2,
            fontWeight: 600,
          }}
        >
          <Check size={14} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};
