import { ExternalLink, Terminal } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PROFILE } from '../utils/constants';

export default function ProblemSolvingSection() {
  return (
    <section
      id="problem-solving"
      className="border-b border-[#263449]/70 bg-[#080D18] py-20 sm:py-24"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="Problem Solving"
          title="Consistent practice in algorithms and logical reasoning."
          subtitle="Actively strengthening problem-solving fundamentals through coding challenges on LeetCode and CodeChef."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PROFILE.codingProfiles.map((profile) => (
            <article
              key={profile.platform}
              className="flex flex-col justify-between rounded-xl border border-[#263449] bg-[#131F32] p-6 transition-colors hover:border-[#4F8CFF]/55"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#263449] bg-[#080D18] text-[#38BDF8]">
                      <Terminal className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#F8FAFC]">
                        {profile.platform}
                      </h3>
                      <p className="font-mono text-xs text-[#94A3B8]">
                        @{profile.handle}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                  {profile.description}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#263449] bg-[#101827] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#4F8CFF]/60 hover:bg-[#080D18]"
                >
                  <span>View {profile.platform} Profile</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#38BDF8]" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
