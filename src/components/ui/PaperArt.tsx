import type { ImageRecord } from '../../content/images';

/**
 * <PaperArt image size surface eager alt />: one of the deck's paper-craft illustrations (white background).
 *
 * - image: a record from src/content/images.ts. Use the `...Sm` record for sizes up to 96 px and the full record
 *   above that.
 * - size: display size in px (square). Spec sizes: 40 (navbar), 56 (signals), 88 to 96 (lists and cards), 140 max.
 * - surface:
 *     'tile'  (default) sits on its own white rounded tile, so it works on any light surface and inside dark UI
 *             (the navbar menu). The image fills the tile edge to edge; its own white margin is the padding.
 *     'blend' no tile, mix-blend-multiply, for ivory or sand backgrounds (the white disappears).
 *     'bare'  no tile and no blend, for white cards.
 *   Never put paper-craft art directly on ink.
 * - eager: load immediately (only for small images above the fold). Default lazy.
 * - alt: defaults to "" (decorative, the usual case next to a heading); pass text when the image carries meaning.
 * Never show more than 3 of these on one screen.
 */
export default function PaperArt({
  image,
  size = 96,
  surface = 'tile',
  eager = false,
  alt = '',
  className = '',
}: {
  image: ImageRecord;
  size?: number;
  surface?: 'tile' | 'blend' | 'bare';
  eager?: boolean;
  alt?: string;
  className?: string;
}) {
  const img = (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={eager ? undefined : 'lazy'}
      decoding="async"
      style={{ width: size, height: size }}
      className={`block shrink-0 object-contain ${surface === 'blend' ? 'mix-blend-multiply' : ''} ${
        surface === 'tile' ? '' : className
      }`}
    />
  );
  if (surface !== 'tile') return img;
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-2xl bg-white ${size <= 48 ? 'rounded-xl' : ''} ${className}`}
    >
      {img}
    </span>
  );
}
