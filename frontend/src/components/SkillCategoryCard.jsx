import { Database, Layout, Server, Wrench } from 'lucide-react';

const CATEGORY_ICONS = {
  Frontend: Layout,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
};

const FOCUS_STYLES = {
  'Primary Focus': 'border-[#4F8CFF]/40 bg-[#4F8CFF]/10 text-[#4F8CFF]',
  'Hands-on Practice': 'border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]',
  'Working Knowledge': 'border-[#263449] bg-[#101827] text-[#94A3B8]',
};

export default function SkillCategoryCard({ skillGroup }) {
  const IconComponent = CATEGORY_ICONS[skillGroup.category] || Wrench;

  return (
    <article className="flex flex-col rounded-xl border border-[#263449] bg-[#131F32] p-6 transition-colors hover:border-[#4F8CFF]/50">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#263449] bg-[#101827] text-[#4F8CFF]">
            <IconComponent className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#F8FAFC]">
              {skillGroup.category}
            </h3>
            {skillGroup.description && (
              <p className="mt-0.5 text-xs text-[#94A3B8]">
                {skillGroup.description}
              </p>
            )}
          </div>
        </div>
      </div>

      <ul className="mt-5 space-y-3">
        {skillGroup.items?.map((item) => {
          const badgeStyle =
            FOCUS_STYLES[item.focusLevel] || FOCUS_STYLES['Working Knowledge'];
          return (
            <li
              key={item.name}
              className="rounded-lg border border-[#263449]/80 bg-[#080D18]/60 px-3.5 py-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-[#F8FAFC]">
                  {item.name}
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${badgeStyle}`}
                >
                  {item.focusLevel}
                </span>
              </div>
              {item.context && (
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                  {item.context}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </article>
  );
}
