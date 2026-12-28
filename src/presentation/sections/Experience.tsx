import type { OrganizationView } from '../../application/getPortfolio';
import { formatRange } from '../../application/yearMonth';
import { useLocale, useMessages } from '../context/locale';
import './Experience.css';

/**
 * Each organization shows its roles as a ladder, newest at the top.
 * The current role is open; earlier ones are collapsed and open on demand.
 */
export function Experience({ organizations }: { organizations: OrganizationView[] }) {
  const t = useMessages();
  const locale = useLocale();
  const { id } = t.sections.experience;

  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section__title">
        {t.experience}
      </h2>

      <div className="experience">
        {organizations.map((org) => (
          <article key={org.id} className="org">
            <header className="org__header">
              <h3 className="org__name">
                {org.url ? (
                  <a href={org.url} target="_blank" rel="noopener noreferrer">
                    {org.name}
                  </a>
                ) : (
                  org.name
                )}
              </h3>
              {org.tenure && <p className="org__tenure">{org.tenure}</p>}
              <p className="org__description">{org.description}</p>
            </header>

            <ol className="ladder">
              {org.rolesNewestFirst.map((role, i) => (
                <li key={role.title} className={`ladder__step${!role.end ? ' ladder__step--current' : ''}`}>
                  <details open={i === 0}>
                    <summary>
                      <span className="ladder__title">{role.title}</span>
                      <span className="ladder__dates">{formatRange(role.start, role.end, locale)}</span>
                    </summary>
                    <ul className="ladder__highlights">
                      {role.highlights.map((item) => (
                        <li key={item.slice(0, 32)}>{item}</li>
                      ))}
                    </ul>
                  </details>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
