import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, X } from 'lucide-react';
import type { UiCopy } from '../data/i18n';

interface QrCodeModalProps {
  open: boolean;
  url: string;
  displayName: string;
  copy: UiCopy;
  onClose: () => void;
  onCopyLink: () => void;
  isCopied: boolean;
  onDownloaded: () => void;
}

export function QrCodeModal({
  open,
  url,
  displayName,
  copy,
  onClose,
  onCopyLink,
  isCopied,
  onDownloaded,
}: QrCodeModalProps) {
  const [dataUrl, setDataUrl] = useState<string>('');
  const [error, setError] = useState<boolean>(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open || !url) return;
    let cancelled = false;
    setError(false);

    QRCode.toDataURL(url, {
      width: 512,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#060d1f',
        light: '#f8fafc',
      },
    })
      .then((generated) => {
        if (!cancelled) setDataUrl(generated);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [open, url]);

  useEffect(() => {
    if (!open) return;
    const prevActive = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      prevActive?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = () => {
    if (!dataUrl) return;
    const anchor = document.createElement('a');
    anchor.href = dataUrl;
    anchor.download = 'ahmed-abo-ibrahim-qr.png';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    onDownloaded();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="qr-modal-title"
        aria-describedby="qr-modal-description"
        className="glass-panel w-full max-w-sm rounded-3xl p-6 text-center sm:p-7"
      >
        <div className="mb-5 flex items-start justify-between gap-4 text-start">
          <div>
            <h2 id="qr-modal-title" className="text-xl font-semibold text-white">
              {copy.qrTitle}
            </h2>
            <p id="qr-modal-description" className="mt-1 text-sm text-slate-300">
              {copy.qrSubtitle}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-200/15 bg-white/[0.04] text-slate-300 transition-colors hover:bg-white/[0.1] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mx-auto flex aspect-square w-56 items-center justify-center overflow-hidden rounded-2xl bg-slate-50 p-3 shadow-inner">
          {error ? (
            <p className="px-4 text-sm text-slate-700">{copy.qrError}</p>
          ) : dataUrl ? (
            <img
              src={dataUrl}
              alt={`${displayName} QR code`}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="h-full w-full animate-pulse rounded-xl bg-slate-200" aria-hidden="true" />
          )}
        </div>

        <p
          dir="ltr"
          className="mt-4 truncate rounded-xl border border-blue-200/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-300"
          title={url}
        >
          {url}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCopyLink}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-blue-200/15 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-slate-100 whitespace-nowrap transition-colors hover:bg-white/[0.09] cursor-pointer sm:text-sm"
          >
            {isCopied ? (
              <Check className="h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
            )}
            <span>{isCopied ? copy.copied : copy.copyLink}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={!dataUrl || error}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer sm:text-sm"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.qrDownload}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
