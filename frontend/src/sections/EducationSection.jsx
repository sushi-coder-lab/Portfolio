import { GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EDUCATION_HISTORY } from '../utils/constants';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-[#263449]/70 bg-[#101827] py-20 sm:py-24"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation and software engineering training."
          subtitle="Structured learning across mathematics, science, and hands-on software development."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {EDUCATION_HISTORY.map((edu) => (
            <article
              key={`${edu.institution}-${edu.period}`}
              className="flex flex-col justify-between rounded-xl border border-[#263449] bg-[#131F32] p-6 transition-colors hover:border-[#4F8CFF]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#263449] bg-[#080D18] text-[#4F8CFF]">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <span className="rounded-md border border-[#263449] bg-[#080D18] px-2.5 py-1 font-mono text-xs text-[#38BDF8]">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#F8FAFC]">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#38BDF8]">
                  {edu.program}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                  {edu.detail}
                </p>
              </div>

              <div className="mt-5 border-t border-[#263449]/80 pt-3.5">
                <span className="font-mono text-xs font-medium text-[#F8FAFC]">
                  {edu.highlight}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
