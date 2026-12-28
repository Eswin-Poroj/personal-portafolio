import type { ImageAsset } from '../../domain/portfolio';

interface PictureProps {
  image: ImageAsset;
  /** CSS sizes hint, e.g. "(min-width: 48rem) 40vw, 100vw". */
  sizes: string;
  eager?: boolean;
  className?: string;
}

/** Responsive WebP with reserved space (no layout shift). Assets are exported at 640 and 1200 px. */
export function Picture({ image, sizes, eager = false, className }: PictureProps) {
  return (
    <img
      className={className}
      src={`${image.src}-1200.webp`}
      srcSet={`${image.src}-640.webp 640w, ${image.src}-1200.webp 1200w`}
      sizes={sizes}
      alt={image.alt}
      width={1200}
      height={Math.round(1200 / image.ratio)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{ aspectRatio: image.ratio }}
    />
  );
}
