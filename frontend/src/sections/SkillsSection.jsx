import SectionHeading from '../components/SectionHeading';
import SkillCategoryCard from '../components/SkillCategoryCard';
import { CardSkeleton } from '../components/LoadingSkeleton';
import ErrorNotice from '../components/ErrorNotice';
import { usePortfolioData } from '../hooks/usePortfolioData';

export default function SkillsSection() {
  const { skills, loading, error, retry } = usePortfolioData();

  return (
    <section
      id="skills"
      className="border-b border-[#263449]/70 bg-[#080D18] py-20 sm:py-24"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies I work with across the stack."
          subtitle="Organized by focus area—presented honestly based on hands-on project and learning experience, without inflated proficiency scores."
        />

        {loading && <CardSkeleton count={4} />}

        {!loading && error && <ErrorNotice message={error} onRetry={retry} />}

        {!loading && !error && (
          <div className="grid gap-6 md:grid-cols-2">
            {skills.map((group) => (
              <SkillCategoryCard key={group._id || group.category} skillGroup={group} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
