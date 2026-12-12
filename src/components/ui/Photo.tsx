import type { ImageRecord } from '../../content/images';

const aspectClass = {
  '4/5': 'aspect-[4/5]',
  '16/10': 'aspect-[16/10]',
  '16/9': 'aspect-video',
  '1/1': 'aspect-square',
  '3/4': 'aspect-[3/4]',
};

/**
 * <Photo image aspect eager position className />: a deck photo in the standard frame (rounded-3xl, hairline ring,
 * object-cover). No filters or duotones.
 *
 * - aspect: '4/5' (portraits, default), '16/10' (landscape cards), '16/9', '1/1', '3/4'.
 * - position: CSS object-position, e.g. 'center 30%'.
 * - rounded: radius class (default rounded-3xl; cards use rounded-2xl).
 * - eager: only for an above-the-fold hero photo (also sets fetchpriority="high"). Default lazy.
 * - alt: defaults to the record's alt; pass "" if decorative.
 * - sizes: optional sizes attribute (single source, so it only matters for future srcsets).
 */
export default function Photo({
  image,
  aspect = '4/5',
  position,
  rounded = 'rounded-3xl',
  eager = false,
  alt,
  className = '',
  imgClassName = '',
}: {
  image: ImageRecord;
  aspect?: keyof typeof aspectClass;
  position?: string;
  rounded?: string;
  eager?: boolean;
  alt?: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-paper-sand ring-1 ring-black/5 ${rounded} ${aspectClass[aspect]} ${className}`}>
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt={alt ?? image.alt}
        loading={eager ? undefined : 'lazy'}
        decoding="async"
        {...(eager ? { fetchpriority: 'high' } : {})}
        style={position ? { objectPosition: position } : undefined}
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
