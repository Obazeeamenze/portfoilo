import { GraduationCap, Layers, Smartphone, Sparkles } from "lucide-react";
import { about, education } from "../data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const values = [
  { icon: Sparkles, title: "Beautiful", text: "Clean, modern designs with attention to detail." },
  { icon: Smartphone, title: "Responsive", text: "Websites that work on phones, tablets and laptops." },
  { icon: Layers, title: "User-friendly", text: "Simple, clear experiences that are easy to use." },
];

export default function About() {
  const [main, ...rest] = about.paragraphs;

  return (
    <section id="about" className="page-x scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionTitle eyebrow="About" title="About Me" />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* LEFT: your text and education */}
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-white/80 sm:text-xl">{main}</p>
              {rest.map((text) => (
                <p key={text} className="mt-4 leading-relaxed text-white/60">
                  {text}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <h3 className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-brand">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                Education
              </h3>

              {education.map((e) => (
                <div
                  key={e.school}
                  className="rounded-2xl border border-ink-line bg-ink-card p-5 sm:p-6"
                >
                  <p className="text-xs font-medium text-white/50">{e.period}</p>
                  <h4 className="mt-1 text-lg font-bold">{e.school}</h4>
                  <p className="text-sm text-white/60">{e.location}</p>
                  <p className="mt-3 font-semibold text-brand">{e.degree}</p>
                  <p className="mt-1 text-sm text-white/70">
                    {e.grade}
                    {e.cgpa ? ` · CGPA: ${e.cgpa}` : ""}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>

          {/* RIGHT: value cards */}
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={0.1 * i}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-ink-line bg-ink-card p-5 sm:flex-col lg:flex-row">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-white/60">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}