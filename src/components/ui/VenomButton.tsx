import { useEffect, useId, useRef, useState, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { startVenom } from './venom';

/** The venom colour: the capsule's ink-navy body, so the strands look like they flow out from under its edge. */
const INK = '#0D1236';

type AnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>;

/**
 * <VenomButton href>label</VenomButton>: a glossy ink capsule whose skin moves on its own. With a mouse, strands
 * reach for the cursor when it comes close, catch it and reel it onto the button (src/components/ui/venom.ts).
 * Styles are the .venom-* rules in index.css.
 *
 * It is a real link, prerendered and usable without JS. Use it once per page, for the one action that matters most
 * (the closing "Let's talk" call to action). On touch screens the strands are off and it is just the living
 * button; with reduced motion it is a still one.
 */
export default function VenomButton({ href, children, ...rest }: AnchorProps & { href: string; children: ReactNode }) {
  const filterId = `venom-goo-${useId().replace(/:/g, '')}`;
  const btn = useRef<HTMLAnchorElement>(null);
  const floor = useRef<HTMLSpanElement>(null);
  const skin = useRef<HTMLCanvasElement>(null);
  const goo = useRef<HTMLCanvasElement>(null);
  const silk = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  // The cursor look-alike and the front coils sit above the whole page, so they are portalled to <body> after hydration.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    const els = {
      btn: btn.current,
      floor: floor.current,
      skin: skin.current,
      goo: goo.current,
      silk: silk.current,
      front: front.current,
      cursor: cursor.current,
    };
    if (!els.btn || !els.floor || !els.skin || !els.goo || !els.silk || !els.front || !els.cursor) return;
    return startVenom(
      { btn: els.btn, floor: els.floor, skin: els.skin, goo: els.goo, silk: els.silk, front: els.front, cursor: els.cursor },
      {
        ink: INK,
        venom: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      }
    );
  }, [mounted]);

  return (
    <span className="venom">
      {/* Behind the button: the goo (thresholded so it fuses like a liquid) and the strands' bodies. */}
      <canvas ref={goo} className="venom-layer" style={{ zIndex: 1, filter: `url(#${filterId})` }} aria-hidden="true" />
      <canvas ref={silk} className="venom-layer" style={{ zIndex: 2 }} aria-hidden="true" />
      <span className="venom-stage">
        <span ref={floor} className="venom-floor" aria-hidden="true" />
        <a ref={btn} href={href} className="venom-btn" {...rest}>
          <canvas ref={skin} className="venom-skin" aria-hidden="true" />
          <i className="venom-spec" aria-hidden="true" />
          <span className="venom-label">{children}</span>
        </a>
      </span>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8" />
        </filter>
      </svg>
      {mounted &&
        createPortal(
          <>
            <div ref={cursor} className="venom-cursor" aria-hidden="true" />
            <canvas ref={front} className="venom-layer venom-front" aria-hidden="true" />
          </>,
          document.body
        )}
    </span>
  );
}
