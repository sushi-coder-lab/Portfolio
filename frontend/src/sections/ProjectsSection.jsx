import { useMemo, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { CardSkeleton } from '../components/LoadingSkeleton';
import ErrorNotice from '../components/ErrorNotice';
import { usePortfolioData } from '../hooks/usePortfolioData';

export default function ProjectsSection() {
  const { projects, loading, error, retry } = usePortfolioData();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(unique)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section
      id="projects"
      className="border-b border-[#263449]/70 bg-[#101827] py-20 sm:py-24"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected work built to learn, solve, and ship."
            subtitle="Projects retrieved dynamically from MongoDB. Missing repository or live deployment links are transparently marked as placeholders."
          />

          {!loading && !error && categories.length > 1 && (
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="mb-10 flex flex-wrap gap-1.5"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#4F8CFF] bg-[#4F8CFF]/15 text-[#F8FAFC]'
                        : 'border-[#263449] bg-[#080D18] text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {loading && <CardSkeleton count={4} />}

        {!loading && error && <ErrorNotice message={error} onRetry={retry} />}

        {!loading && !error && (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard key={project._id || project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
