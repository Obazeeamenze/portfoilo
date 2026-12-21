import { skills } from "../data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Skills() {
  return (
    <section id="skills" className="page-x scroll-mt-20 bg-ink-card/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionTitle eyebrow="Skills" title="What I Work With" />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {skills.map(({ name, icon: Icon, blurb }, i) => (
            <Reveal key={name} delay={0.06 * i}>
              <div className="h-full rounded-2xl border border-ink-line bg-black p-6 transition-colors duration-300 [@media(hover:hover)]:hover:border-brand">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15 text-brand">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="mt-1 text-sm text-white/60">{blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}