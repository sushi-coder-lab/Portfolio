import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Code2, ExternalLink, Github, Info } from 'lucide-react';
import { fetchProjectById } from '../services/api';
import { CardSkeleton } from '../components/LoadingSkeleton';
import ErrorNotice from '../components/ErrorNotice';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProject = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchProjectById(id);
      setProject(res.data);
    } catch (err) {
      setError(
        err?.response?.data?.message || 'Unable to load project details.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    loadProject();
  }, [id]);

  const hasGithub = Boolean(project?.githubUrl && project.githubUrl.trim());
  const hasLiveDemo = Boolean(project?.liveDemoUrl && project.liveDemoUrl.trim());

  return (
    <main className="min-h-[calc(100vh-140px)] bg-[#080D18] py-14 sm:py-20">
      <div className="section-container max-w-4xl">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-lg border border-[#263449] bg-[#101827] px-3.5 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#4F8CFF]/60 hover:text-[#F8FAFC]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>

        <div className="mt-8">
          {loading && <CardSkeleton count={1} />}

          {!loading && error && (
            <ErrorNotice message={error} onRetry={loadProject} />
          )}

          {!loading && !error && project && (
            <article className="overflow-hidden rounded-2xl border border-[#263449] bg-[#131F32]">
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#263449] bg-[#080D18]">
                <img
                  src={project.image || '/images/projects/ecommerce.svg'}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <span className="inline-block rounded-md border border-[#263449] bg-[#080D18] px-2.5 py-1 font-mono text-xs text-[#38BDF8]">
                  {project.category || 'Project'}
                </span>

                <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                  {project.title}
                </h1>

                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6">
                  <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                    Technologies Used
                  </h2>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.technologies?.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#263449] bg-[#080D18] px-3 py-1 font-mono text-xs text-[#F8FAFC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                {project.features?.length > 0 && (
                  <div className="mt-7">
                    <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                      Key Features
                    </h2>
                    <ul className="mt-3 space-y-2.5">
                      {project.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#94A3B8]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Links or Transparent Placeholders */}
                <div className="mt-8 border-t border-[#263449] pt-6">
                  <div className="flex flex-wrap gap-3">
                    {hasGithub ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-[#263449] bg-[#101827] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#4F8CFF]/60"
                      >
                        <Github className="h-4 w-4" />
                        <span>View Source on GitHub</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#263449] bg-[#101827] px-4 py-2.5 text-xs font-medium text-[#94A3B8]">
                        <Code2 className="h-4 w-4 text-[#38BDF8]" />
                        <span>GitHub URL Placeholder</span>
                      </span>
                    )}

                    {hasLiveDemo ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#4F8CFF] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:bg-[#3b7bf5]"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Open Live Demo</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#263449] bg-[#101827] px-4 py-2.5 text-xs font-medium text-[#94A3B8]">
                        <ExternalLink className="h-4 w-4 text-[#94A3B8]" />
                        <span>Live Demo URL Placeholder</span>
                      </span>
                    )}
                  </div>

                  {(!hasGithub || !hasLiveDemo) && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#263449] bg-[#080D18] p-3.5 text-xs text-[#94A3B8]">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                      <span>
                        Repository or live deployment URLs for this project are
                        intentionally left as placeholders until published. Update
                        them in MongoDB or{' '}
                        <code className="font-mono text-[#F8FAFC]">
                          backend/utils/seedData.js
                        </code>
                        .
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </main>
  );
}
