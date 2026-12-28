import type { Profile, SkillGroup } from '../../domain/portfolio';
import { useMessages } from '../context/locale';
import './About.css';

export function About({ profile, skills }: { profile: Profile; skills: SkillGroup[] }) {
  const t = useMessages();
  const { id } = t.sections.about;

  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section__title">
        {t.about.title}
      </h2>

      <div className="about__bio">
        {profile.about.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <dl className="about__facts">
        {skills.map((group) => (
          <div key={group.name}>
            <dt>{group.name}</dt>
            <dd>{group.items.join(', ')}</dd>
          </div>
        ))}
        <div>
          <dt>{t.about.languages}</dt>
          <dd>{profile.languages.map((l) => `${l.name} (${l.level})`).join(', ')}</dd>
        </div>
      </dl>

      <h3 className="about__subtitle">{t.about.education}</h3>
      <ul className="about__education">
        {profile.education.map((item) => (
          <li key={item.title}>
            <p className="about__edu-title">{item.title}</p>
            <p>
              {item.institution}, {item.period}
            </p>
            {item.note && <p>{item.note}</p>}
          </li>
        ))}
      </ul>
      <p className="about__volunteering">
        <strong>{t.about.volunteering}</strong> {profile.volunteering}
      </p>
    </section>
  );
}
