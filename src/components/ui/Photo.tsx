import { srcSetProps, type ImageRecord } from '../../content/images';

const aspectClass = {
  '4/5': 'aspect-[4/5]',
  '16/10': 'aspect-[16/10]',
  '16/9': 'aspect-video',
  '1/1': 'aspect-square',
  '3/4': 'aspect-[3/4]',
  '6/5': 'aspect-[6/5]',
  '3/2': 'aspect-[3/2]',
  '2/1': 'aspect-[2/1]',
};

/**
 * <Photo image aspect eager position className />: a deck photo in the standard frame (rounded-3xl, hairline ring,
 * object-cover). No filters or duotones.
 *
 * - aspect: '4/5' (portraits, default), '16/10' (landscape cards), '16/9', '1/1', '3/4', '6/5', '3/2', '2/1'.
 * - position: CSS object-position, e.g. 'center 30%'.
 * - rounded: radius class (default rounded-3xl; cards use rounded-2xl).
 * - eager: only for an image in the first screen (also sets fetchpriority="high" unless priority is false). Default lazy.
 * - priority: set false for an eager image that is not the page's LCP image (no fetchpriority="high").
 * - alt: defaults to the record's alt; pass "" if decorative.
 * - deferred: render only the sand frame, without the image (for content hidden under an open panel, so it costs no
 *   download until it can be seen).
 * - sizes: the sizes attribute, used when the record has a half-size `srcSm` (then a srcset is emitted). Defaults to a
 *   conservative guess for a column image; pass the real layout width where you know it.
 */
export default function Photo({
  image,
  aspect = '4/5',
  position,
  rounded = 'rounded-3xl',
  eager = false,
  priority = true,
  alt,
  className = '',
  imgClassName = '',
  sizes = '(min-width: 1024px) 40vw, 100vw',
  deferred = false,
}: {
  image: ImageRecord;
  aspect?: keyof typeof aspectClass;
  position?: string;
  rounded?: string;
  eager?: boolean;
  priority?: boolean;
  alt?: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  deferred?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-paper-sand ring-1 ring-black/5 ${rounded} ${aspectClass[aspect]} ${className}`}>
      {!deferred && (
        <img
          src={image.src}
          {...srcSetProps(image, sizes)}
          width={image.width}
          height={image.height}
          alt={alt ?? image.alt}
          loading={eager ? undefined : 'lazy'}
          decoding="async"
          {...(eager && priority ? { fetchpriority: 'high' } : {})}
          style={position ? { objectPosition: position } : undefined}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
