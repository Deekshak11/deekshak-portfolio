import { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  src: string;
  title?: string;
  liveUrl?: string;
  onClose: () => void;
};

export function DemoVideoModal({
  open,
  src,
  title = "Business OS demo",
  liveUrl,
  onClose,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => {
      void videoRef.current?.play().catch(() => {});
    }, 80);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      const v = videoRef.current;
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="glass-strong relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-glow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{title}</p>
            <p className="text-[11px] text-muted-foreground">
              Walkthrough · Esc or click outside to close
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg hover:bg-white/10"
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <div className="min-h-0 flex-1 bg-black">
          <video
            ref={videoRef}
            src={src}
            controls
            playsInline
            preload="metadata"
            className="mx-auto max-h-[min(72vh,720px)] w-full bg-black"
          >
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex min-h-10 items-center rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              Open live app
            </a>
          ) : null}
          <a
            href={src}
            download
            className="glass-strong inline-flex min-h-10 items-center rounded-xl px-3.5 py-2 text-xs font-semibold hover:bg-white/10"
          >
            Download video
          </a>
        </div>
      </div>
    </div>
  );
}
