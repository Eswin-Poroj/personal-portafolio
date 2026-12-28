import { ChatDemo } from '../components/ChatDemo';
import { IntroPanel } from '../components/IntroPanel';
import { usePortfolio } from '../context/dependencies';
import { useMessages } from '../context/locale';
import { usePageMeta } from '../hooks/usePageMeta';
import { About } from '../sections/About';
import { Community } from '../sections/Community';
import { Contact } from '../sections/Contact';
import { Experience } from '../sections/Experience';
import { Projects } from '../sections/Projects';
import './HomePage.css';

export default function HomePage() {
  const portfolio = usePortfolio();
  const { profile } = portfolio;
  const t = useMessages();

  usePageMeta({
    title: `${profile.name} | ${profile.role}`,
    description: profile.tagline,
  });

  return (
    <div className="home">
      <IntroPanel profile={profile} />

      <main id="contenido" className="home__content">
        <ChatDemo demo={portfolio.demo} />
        <Experience organizations={portfolio.organizations} />
        <Projects projects={portfolio.projects} />
        <About profile={profile} skills={portfolio.skills} />
        <Community awards={portfolio.awards} gallery={portfolio.gallery} />
        <Contact links={profile.contact} cvUrl={profile.cvUrl} />

        <footer className="home__footer">
          <p>{t.footer(profile.name)}</p>
        </footer>
      </main>
    </div>
  );
}
