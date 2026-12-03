import { motion } from 'framer-motion';
import { Code2, Compass, Users } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const PILLARS = [
  {
    icon: Code2,
    title: 'User-First Frontend Craft',
    description:
      'Focused on writing clean, semantic HTML, responsive CSS, and maintainable React components that feel intuitive on every screen size.',
  },
  {
    icon: Compass,
    title: 'Problem-Solving Mindset',
    description:
      'Approaching challenges step by step—breaking down UI flows, debugging API integrations, and practicing algorithmic logic consistently.',
  },
  {
    icon: Users,
    title: 'Teamwork & Leadership',
    description:
      'Experienced in coordinating 150+ students as DISCO and mentoring peers through programming fundamentals and collaborative learning.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#263449]/70 bg-[#101827] py-20 sm:py-24"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Turning curiosity and discipline into practical web software."
          subtitle="A closer look at my software development journey, mindset, and campus leadership."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="space-y-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base lg:col-span-7"
          >
            <p>
              I am an aspiring Frontend Developer from{' '}
              <span className="font-medium text-[#F8FAFC]">
                Chhattisgarh, India
              </span>
              , focused on building modern web applications that are responsive,
              accessible, and genuinely useful. My guiding principle is simple:{' '}
              <span className="font-medium text-[#F8FAFC]">
                I don&apos;t just write code—I build meaningful digital experiences
                and solve real problems.
              </span>
            </p>

            <p>
              My software development journey took shape through the{' '}
              <span className="font-medium text-[#F8FAFC]">
                Chulo Aasman / NavGurukul Software Development Learning Program
              </span>
              , where I transitioned from foundational concepts to building
              interactive frontend applications and full-stack projects with
              JavaScript, React.js, Node.js, Express.js, and MongoDB. Learning in
              a peer-driven environment taught me how to learn independently,
              debug patiently, and ship working software under real constraints.
            </p>

            <p>
              Beyond writing code, serving as{' '}
              <span className="font-medium text-[#F8FAFC]">
                DISCO (Discipline Coordinator)
              </span>{' '}
              for 150+ students and mentoring junior peers strengthened my
              communication, ownership, and collaboration skills. Whether I am
              refining a user interface or helping someone understand a tricky
              JavaScript concept, I bring consistency, curiosity, and a strong
              continuous-learning attitude to every team I work with.
            </p>
          </motion.div>

          {/* Engineering Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="space-y-4 lg:col-span-5"
          >
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#263449] bg-[#131F32] p-5 transition-colors hover:border-[#4F8CFF]/45"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#263449] bg-[#080D18] text-[#38BDF8]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#F8FAFC]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
