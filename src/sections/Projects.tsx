import ProjectCard from '../components/content/ProjectCard';
import { RevealGroup } from '../components/ui/Reveal';
import SectionHeader from '../components/ui/SectionHeader';
import { useI18n } from '../context/I18nContext';

export default function Projects() {
  const { t, content } = useI18n();
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeader index="02" title={t('projects.title')} lead={t('projects.lead')} />
        <RevealGroup className="projects__grid" stagger={0.12}>
          {content.projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
