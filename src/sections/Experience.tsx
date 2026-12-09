import ExperienceTimeline from '../components/content/ExperienceTimeline';
import SectionHeader from '../components/ui/SectionHeader';
import { useI18n } from '../context/I18nContext';

export default function Experience() {
  const { t, content } = useI18n();
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeader index="04" title={t('experience.title')} lead={t('experience.lead')} />
        <ExperienceTimeline entries={content.experience} />
      </div>
    </section>
  );
}
