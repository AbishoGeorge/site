import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';

interface OverlayShellProps {
  open: boolean;
  /** Closes the panel (Escape and the backdrop also call it). */
  onClose: () => void;
  /** Where closing goes, shown next to the arrow, e.g. "Use cases" or "Back". */
  backLabel: string;
  label: string;
  /** Changing this scrolls the panel back to the top, e.g. when moving between use cases. */
  scrollKey?: string | number;
  /** False when the panel is already open as the page loads (a use case's own page): it shows without rising in. */
  appear?: boolean;
  children: ReactNode;
}

/** Everything that can take keyboard focus, for the focus trap. */
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Keeps Tab and Shift+Tab inside `root`, wrapping from the last focusable element to the first and back. */
function trapTab(e: KeyboardEvent, root: HTMLElement | null) {
  if (!root) return;
  const items = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.getClientRects().length > 0);
  if (!items.length) {
    e.preventDefault();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement as HTMLElement | null;
  const inside = !!active && root.contains(active);
  if (e.shiftKey && (!inside || active === first)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (!inside || active === last)) {
    e.preventDefault();
    first.focus();
  }
}

/** Matches the panel transition below, so the panel unmounts once it has slid away. */
const EXIT_MS = 400;

/**
 * A panel that rises over the page under the site's fixed navbar, so moving into it feels like part of the same
 * site. The page stays visible behind it, dimmed with a flat tint (no blur). Only opacity and transform animate,
 * with CSS transitions: `rendered` keeps the panel mounted while it slides away, `shown` drives the transition.
 */
export default function OverlayShell({
  open,
  onClose,
  backLabel,
  label,
  scrollKey,
  appear = true,
  children,
}: OverlayShellProps) {
  const backRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const appearRef = useRef(appear);
  appearRef.current = appear;
  // A panel open at first render without `appear` (a use case's own page) is fully shown in the prerendered HTML.
  const [rendered, setRendered] = useState(open);
  const [shown, setShown] = useState(open && !appear);

  useEffect(() => {
    if (open) {
      setRendered(true);
      // Two frames: mount at the start state, then switch so the transition runs.
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setShown(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
    setShown(false);
    const t = window.setTimeout(() => setRendered(false), EXIT_MS);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    // Move focus into a panel opened from the page, unless something inside already took it. A panel that is the
    // page itself (appear false) leaves focus where the browser puts it on load, so no ring shows on arrival.
    const raf = requestAnimationFrame(() => {
      if (appearRef.current && !panelRef.current?.contains(document.activeElement)) {
        backRef.current?.focus({ preventScroll: true });
      }
    });
    // Escape closes; Tab stays inside the dialog (aria-modal), so keyboard focus never reaches the dimmed page.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'Tab') trapTab(e, panelRef.current);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [scrollKey]);

  if (!rendered) return null;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-[45] bg-ink-950/50 transition-opacity duration-[250ms] motion-reduce:transition-none ${
          shown ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        // The dimmed margins around the panel belong to this wrapper, so a click on them closes it like the backdrop.
        onClick={(e) => e.target === e.currentTarget && onClose()}
        className={`fixed inset-x-0 bottom-0 top-[80px] z-[46] px-2 pb-2 transition-[opacity,transform] duration-[400ms] ease-brand motion-reduce:transition-none sm:px-4 sm:pb-4 ${
          shown ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
      >
        <div className="relative mx-auto flex h-full max-w-[80rem] flex-col overflow-hidden rounded-[28px] bg-paper shadow-[0_-20px_60px_-30px_rgba(11,16,48,0.6)] ring-1 ring-line">
          <div className="relative z-10 flex shrink-0 items-center border-b border-line bg-paper px-3 py-2.5 sm:px-5">
            <button
              ref={backRef}
              type="button"
              onClick={onClose}
              className="group inline-flex h-10 items-center gap-2 rounded-full pl-2 pr-4 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-paper-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white ring-1 ring-line">
                <ArrowLeft
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
                />
              </span>
              <span className="whitespace-nowrap">{backLabel}</span>
            </button>
          </div>
          <div ref={scrollRef} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
