import { useEffect } from "react";

type Props = {
  open: boolean;
  src: string;
  alt: string;
  title: string;
  onClose: () => void;
  liveUrl?: string;
};

export function ProjectLightbox({
  open,
  src,
  alt,
  title,
  onClose,
  liveUrl,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="glass-strong relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl shadow-glow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{title}</p>
            <p className="text-[11px] text-muted-foreground">
              Snapshot · click outside or press Esc to close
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
        <div className="min-h-0 flex-1 overflow-auto bg-black/40 p-2 sm:p-4">
          <img
            src={src}
            alt={alt}
            className="mx-auto max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
        <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3">
          <a
            href={src}
            target="_blank"
            rel="noreferrer"
            className="glass-strong inline-flex min-h-10 items-center rounded-xl px-3.5 py-2 text-xs font-semibold hover:bg-white/10"
          >
            Open full PNG
          </a>
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex min-h-10 items-center rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              Open live
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
