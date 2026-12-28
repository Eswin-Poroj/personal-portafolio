/**
 * Content is written once, with every piece of text in both languages side by side.
 * The types require both keys, so a missing translation fails the build instead
 * of showing up as a blank on the live site.
 */

import type { ImageAsset, Locale } from '../../domain/portfolio';

/** A string in every published language. */
export type Text = Record<Locale, string>;

/** A list of strings (paragraphs, bullets) in every published language. */
export type TextList = Record<Locale, string[]>;

export type ImageSource = Omit<ImageAsset, 'alt' | 'caption'> & { alt: Text; caption?: Text };

export function resolveImage(image: ImageSource, locale: Locale): ImageAsset {
  return { ...image, alt: image.alt[locale], caption: image.caption?.[locale] };
}
