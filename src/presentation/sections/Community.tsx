import type { Award, ImageAsset } from '../../domain/portfolio';
import { Picture } from '../components/Picture';
import { useMessages } from '../context/locale';
import './Community.css';

export function Community({ awards, gallery }: { awards: Award[]; gallery: ImageAsset[] }) {
  const t = useMessages();
  const { id } = t.sections.community;

  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section__title">
        {t.community.title}
      </h2>

      <ul className="awards">
        {awards.map((award) => (
          <li key={award.id}>
            <p className="awards__title">{award.title}</p>
            <p>{award.detail}</p>
          </li>
        ))}
      </ul>

      {/* Mobile: a strip you swipe sideways. Desktop: a three-photo row. */}
      <ul className="gallery" aria-label={t.community.photos}>
        {gallery.map((photo) => (
          <li key={photo.src}>
            <figure>
              <Picture image={photo} sizes="(min-width: 64rem) 18vw, 75vw" />
              {photo.caption && <figcaption>{photo.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
