import { Briefcase, HeartHandshake, ShieldCheck, Users } from 'lucide-react';

const TYPE_ICONS = {
  Leadership: ShieldCheck,
  Mentorship: Users,
  Facilitation: HeartHandshake,
  Development: Briefcase,
};

export default function ExperienceTimelineItem({ item, isLast }) {
  const Icon = TYPE_ICONS[item.type] || Briefcase;

  return (
    <div className="relative pl-8 sm:pl-10">
      {/* Vertical line */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[11px] top-8 h-[calc(100%-16px)] w-px bg-[#263449]"
        />
      )}

      {/* Timeline node */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border ${
          item.current
            ? 'border-[#4F8CFF] bg-[#4F8CFF]/15 text-[#4F8CFF]'
            : 'border-[#263449] bg-[#101827] text-[#94A3B8]'
        }`}
      >
        <Icon className="h-3.5 w-3.5" />
      </span>

      <article className="rounded-xl border border-[#263449] bg-[#131F32] p-5 transition-colors hover:border-[#4F8CFF]/45 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-[#F8FAFC] sm:text-lg">
              {item.role}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-[#38BDF8]">
              {item.organization}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {item.current && (
              <span className="rounded-full border border-[#4F8CFF]/40 bg-[#4F8CFF]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#4F8CFF]">
                Active
              </span>
            )}
            <span className="rounded-md border border-[#263449] bg-[#080D18] px-2.5 py-1 font-mono text-xs text-[#94A3B8]">
              {item.duration}
            </span>
          </div>
        </div>

        {item.summary && (
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
            {item.summary}
          </p>
        )}

        {item.responsibilities?.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-[#263449]/70 pt-3.5">
            {item.responsibilities.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F8CFF]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </article>
    </div>
  );
}
