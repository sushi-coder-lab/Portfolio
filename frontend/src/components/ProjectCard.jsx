import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, Github } from 'lucide-react';

export default function ProjectCard({ project }) {
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLiveDemo = Boolean(project.liveDemoUrl && project.liveDemoUrl.trim());
  const detailPath = `/projects/${project.slug || project._id}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#263449] bg-[#131F32] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4F8CFF]/60 hover:shadow-card">
      {/* Project Screenshot */}
      <Link
        to={detailPath}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#263449] bg-[#080D18]"
      >
        <img
          src={project.image || '/images/projects/ecommerce.svg'}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute left-3 top-3 rounded-md border border-[#263449] bg-[#080D18]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#38BDF8]">
          {project.category || 'Project'}
        </span>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <Link to={detailPath} className="group/title">
            <h3 className="text-lg font-semibold text-[#F8FAFC] transition-colors group-hover/title:text-[#4F8CFF]">
              {project.title}
            </h3>
          </Link>
          <Link
            to={detailPath}
            aria-label={`View details for ${project.title}`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#263449] bg-[#101827] text-[#94A3B8] transition-colors hover:border-[#4F8CFF]/60 hover:text-[#F8FAFC]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
          {project.shortDescription}
        </p>

        {/* Key Features */}
        {project.features?.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {project.features.slice(0, 3).map((feature, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#94A3B8]"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies?.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#263449] bg-[#080D18] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#263449]/80 pt-4">
          {hasGithub ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#263449] bg-[#101827] px-3 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#4F8CFF]/60"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <Link
              to={detailPath}
              title="GitHub link placeholder — click to inspect project details"
              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#263449] bg-[#101827]/70 px-3 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#4F8CFF]/50 hover:text-[#F8FAFC]"
            >
              <Code2 className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>GitHub (Placeholder)</span>
            </Link>
          )}

          {hasLiveDemo ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F8CFF] px-3 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:bg-[#3b7bf5]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          ) : (
            <Link
              to={detailPath}
              title="Live demo link placeholder — click to inspect project details"
              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#263449] bg-[#101827]/70 px-3 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#4F8CFF]/50 hover:text-[#F8FAFC]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" />
              <span>Live Demo (Placeholder)</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
