import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  BadgeCheck,
  Banknote,
  Building2,
  CalendarClock,
  LineChart,
  Mail,
  Phone,
  RefreshCcw,
  UserRoundCheck,
  UserRoundPlus,
  type LucideIcon,
} from 'lucide-react';
// The engine (with d3-geo, topojson and the world map) is loaded on demand, so it stays out of every page's bundle.
import type { GlobeEngine, GlobePhase } from './GlobeEngine';
import { exampleSignals, signalKindLabel, type ExampleSignal, type SignalKind } from './signals';

// The same icon stands for the same kind of signal everywhere on the site.
const kindIcon: Record<SignalKind, LucideIcon> = {
  funding: Banknote,
  hiring: UserRoundPlus,
  leadership: UserRoundCheck,
  expansion: Building2,
  tech: RefreshCcw,
  renewal: CalendarClock,
  earnings: LineChart,
};

const TAG_SLOTS = 3;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

function statusText(phase: GlobePhase, s: ExampleSignal | undefined) {
  if (!s || phase === 'intro') return 'Scanning for signals';
  if (phase === 'fly') return `Scanning ${s.country === 'United States of America' ? 'United States' : s.country}`;
  return `Signal found · ${s.city}`;
}

/**
 * The hero globe: a canvas globe (GlobeEngine) that turns and dives into one city at a time, with a signal card
 * hanging off the pin. Fills its positioned parent. The engine only runs while the globe is on screen, and all the
 * HTML animation is CSS (globe-* classes in index.css), so it stops under prefers-reduced-motion.
 */
export default function SignalGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [{ phase, index }, setView] = useState<{ phase: GlobePhase; index: number }>({ phase: 'intro', index: -1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let engine: GlobeEngine | null = null;
    let disposed = false;
    import('./GlobeEngine').then(({ GlobeEngine }) => {
      if (disposed) return;
      engine = new GlobeEngine({
        canvas,
        signals: exampleSignals,
        onPhase: (p, i) => setView({ phase: p, index: i }),
        anchor: anchorRef.current,
        tags: tagRefs.current,
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
      sync();
    });
    // The first frame is drawn as soon as the map data loads, so the globe is there on arrival. The motion waits
    // until the visitor first interacts, or 2.5 s after the page has loaded, whichever comes first: the page's own
    // loading and first input are never queued behind animation frames.
    let visible = false;
    let armed = false;
    const sync = () => (armed && visible ? engine?.start() : engine?.stop());
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    const wake = ['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
    let timer = 0;
    const arm = () => {
      if (armed) return;
      armed = true;
      window.clearTimeout(timer);
      wake.forEach((t) => window.removeEventListener(t, arm));
      window.removeEventListener('load', afterLoad);
      sync();
    };
    const afterLoad = () => {
      timer = window.setTimeout(arm, 2500);
    };
    wake.forEach((t) => window.addEventListener(t, arm, { passive: true }));
    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad, { once: true });
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
      wake.forEach((t) => window.removeEventListener(t, arm));
      window.removeEventListener('load', afterLoad);
      disposed = true;
      engine?.destroy();
    };
  }, []);

  const signal = index >= 0 ? exampleSignals[index] : undefined;
  // The card stays mounted through 'leave' so it can play its exit before the next flight.
  const cardOpen = !!signal && (phase === 'show' || phase === 'leave');
  const found = phase === 'arrive' || phase === 'show' || phase === 'leave';
  const status = statusText(phase, signal);

  return (
    <div className="absolute inset-0">
      <p className="sr-only">
        Animation: a globe turns and zooms into one country at a time, and shows an example of the kind of buying
        signal we find there.
      </p>
      {/* The canvas fades out toward its edges, so a zoomed-in globe melts into the band instead of showing a box. */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_72%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Status */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex justify-center">
        <div className="flex items-center gap-2 rounded-full bg-ink-800/90 px-3 py-1.5 text-xs font-medium text-mist ring-1 ring-white/10">
          <span className="relative flex h-2 w-2">
            <span
              className={`absolute inline-flex h-full w-full rounded-full opacity-70 ${
                found ? 'bg-marigold-400' : 'animate-ping bg-berry-300'
              }`}
            />
            <span className={`relative inline-flex h-2 w-2 rounded-full ${found ? 'bg-marigold-400' : 'bg-berry-300'}`} />
          </span>
          <span key={status} className="globe-fade block whitespace-nowrap">
            {status}
          </span>
        </div>
      </div>

      {/* Short tags at other cities, positioned and filled by the engine. */}
      {Array.from({ length: TAG_SLOTS }, (_, i) => (
        <div
          key={i}
          ref={(el) => {
            tagRefs.current[i] = el;
          }}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 opacity-0 will-change-transform"
        >
          <div className="-translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-berry-700 shadow-md shadow-black/30">
            <span data-label />
          </div>
        </div>
      ))}

      {/* The signal card hangs off the pin and travels with it. */}
      <div ref={anchorRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 will-change-transform">
        {cardOpen && signal && <SignalCard key={signal.id} signal={signal} leaving={phase === 'leave'} />}
      </div>
    </div>
  );
}

function SignalCard({ signal, leaving }: { signal: ExampleSignal; leaving: boolean }) {
  const Icon = kindIcon[signal.kind];
  const words = signal.headline.split(' ');

  return (
    <div
      data-leaving={leaving || undefined}
      className="globe-card absolute left-0 top-0 w-[min(300px,calc(100vw-40px))] -translate-x-1/2 pt-8 sm:pt-9"
    >
      {/* Leader line from the pin to the card. */}
      <span className="globe-leader absolute left-1/2 top-3 h-5 w-px sm:h-6 origin-top bg-gradient-to-b from-marigold-400 to-marigold-300/40" />
      <div className="globe-card-body origin-top rounded-2xl bg-white p-3.5 text-ink sm:p-4 shadow-[0_30px_60px_-24px_rgba(0,0,0,.7)] ring-1 ring-black/5">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-marigold-100 text-marigold-700">
            <Icon className="h-4 w-4" />
          </span>
          <span className="text-xs font-semibold text-marigold-700">{signalKindLabel[signal.kind]}</span>
          <span className="ml-auto text-[11px] text-ink-muted">Example · {signal.age}</span>
        </div>

        <p className="mt-2.5 font-display text-[15px] font-bold leading-snug sm:mt-3">
          {words.map((w, i) => (
            <span key={i} className="globe-word inline-block" style={{ '--d': `${300 + i * 35}ms` } as CSSProperties}>
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 border-t border-line pt-3 text-xs text-ink-muted">
          <span>{signal.segment}</span>
          <span className="shrink-0 font-medium text-ink-soft">
            {signal.city}, {signal.countryCode}
          </span>
        </div>
        <div className="mt-1 text-[11px] text-ink-muted">Source: {signal.source}</div>

        {/* Who to reach out to, shown masked as a preview. */}
        <div className="globe-contact mt-2.5 rounded-xl bg-berry-50 p-3 sm:mt-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-berry-700 text-[11px] font-bold text-white">
              {initials(signal.contact.name)}
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="text-[13px] font-semibold text-ink">{signal.contact.name}</div>
              <div className="text-[11px] leading-snug text-ink-muted">{signal.contact.title}</div>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-verify ring-1 ring-verify/20">
              <BadgeCheck className="h-3 w-3" />
              Verified
            </span>
          </div>
          <div className="mt-2.5 grid gap-1 text-[12px] text-ink-soft">
            <span className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-berry-700" />
              <span className="font-mono tracking-tight">{signal.contact.email}</span>
            </span>
            <span className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-berry-700" />
              <span className="font-mono tracking-tight">{signal.contact.phone}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
