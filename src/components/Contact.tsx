import { ArrowUpRight } from "lucide-react";
import { socials } from "../data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  return (
    <section id="contact" className="page-x scroll-mt-20 bg-ink-card/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionTitle eyebrow="Contact" title="Let's Talk" />
        </Reveal>

        <Reveal>
          <p className="max-w-xl text-lg text-white/70">
            Have a project in mind or want to say hello? Find me on social media.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {socials.map(({ label, href, icon: Icon }, i) => (
            <Reveal key={label} delay={0.08 * i}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[64px] items-center justify-between gap-4 rounded-2xl border border-ink-line bg-black p-5 transition-colors duration-300 active:border-brand [@media(hover:hover)]:hover:border-brand"
              >
                <span className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-lg font-bold">{label}</span>
                </span>
                <ArrowUpRight
                  className="h-5 w-5 text-white/40 transition-colors group-active:text-brand [@media(hover:hover)]:group-hover:text-brand"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}