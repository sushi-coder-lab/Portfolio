import SectionHeading from '../components/SectionHeading';
import ExperienceTimelineItem from '../components/ExperienceTimelineItem';
import { CardSkeleton } from '../components/LoadingSkeleton';
import ErrorNotice from '../components/ErrorNotice';
import { usePortfolioData } from '../hooks/usePortfolioData';

export default function ExperienceSection() {
  const { experience, loading, error, retry } = usePortfolioData();

  return (
    <section
      id="experience"
      className="border-b border-[#263449]/70 bg-[#080D18] py-20 sm:py-24"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Experience & Leadership"
          title="Ownership, community coordination, and peer mentorship."
          subtitle="Practical responsibilities across student leadership, mentoring junior learners, and campus wellness facilitation."
        />

        {loading && <CardSkeleton count={2} />}

        {!loading && error && <ErrorNotice message={error} onRetry={retry} />}

        {!loading && !error && (
          <div className="max-w-3xl space-y-6">
            {experience.map((item, idx) => (
              <ExperienceTimelineItem
                key={item._id || item.role}
                item={item}
                isLast={idx === experience.length - 1}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
