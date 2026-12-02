import { SectionHeader } from "../ui/SectionHeader";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeader label="Experience" title="Work experience." />
      <div className="relative mx-auto mt-12 max-w-5xl">
        {/* timeline line: left on phones, between the columns on wider screens */}
        <div
          className="absolute left-4 top-0 h-full w-px bg-line md:left-[calc(17rem+1.5rem)]"
          aria-hidden="true"
        />
        <ol className="space-y-10 md:space-y-14">
          {experience.map((job) => (
            <li key={job.company} className="relative">
              <span
                className="absolute left-4 top-2 z-10 flex size-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-indigo bg-bg md:left-[calc(17rem+1.5rem)]"
                aria-hidden="true"
              >
                <span className="size-1.5 rounded-full bg-indigo" />
              </span>
              <div className="grid gap-4 pl-11 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-12 md:pl-0">
                <Reveal>
                  <div className="md:sticky md:top-28 md:text-right">
                    <p className="text-sm text-muted">
                      <span className="whitespace-nowrap">{job.period}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="whitespace-nowrap">{job.location}</span>
                    </p>
                    <h3 className="mt-2 text-xl font-bold leading-snug text-ink md:text-2xl">{job.role}</h3>
                    <p className="mt-1 text-base font-medium text-indigo md:text-lg">{job.company}</p>
                  </div>
                </Reveal>
                <Reveal delay={100}>
                  <div className="rounded-2xl border border-line bg-panel p-5 sm:p-6">
                    <ul className="space-y-2.5">
                      {job.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-indigo/70" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {job.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line bg-panel-strong px-3 py-1 text-xs font-medium text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
