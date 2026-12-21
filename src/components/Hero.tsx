import { motion, useReducedMotion, type Variants } from "framer-motion";
import { profile } from "../data/site";
import Button from "./Button";
import Decorations from "./Decorations";
import ImageWithFallback from "./ImageWithFallback";
import SocialIcons from "./SocialIcons";
import TypedLine from "./TypedLine";

/* Typing timeline (milliseconds). Each line starts after the one before it. */
const HELLO_AT = 400;
const OBAZEE_AT = 1350;
const PHILOMENA_AT = 2000;
const EGHOSA_AT = 2875;
const REST_AT = 3.2; // seconds: when the title, intro and buttons appear

// Child: gentle fade-in with a tiny lift.
const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } },
};

/**
 * One line of the big background name that drifts sideways forever.
 * The word is repeated 4 times and we slide by exactly half (-50%),
 * so when the loop restarts it looks seamless.
 */
function DriftingWord({
  word,
  direction,
  seconds,
}: {
  word: string;
  direction: "left" | "right";
  seconds: number;
}) {
  return (
    <motion.div
      className="flex w-max whitespace-nowrap"
      animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
      transition={{ duration: seconds, repeat: Infinity, ease: "linear" }}
    >
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="pr-[0.35em] text-[clamp(2.5rem,14vw,13rem)]">
          {word}
        </span>
      ))}
    </motion.div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  // Starts the children one after another (stagger), after the typing is done.
  const stagger: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.18, delayChildren: reduce ? 0 : REST_AT } },
  };

  return (
    <section
      id="home"
      className="hero-height relative flex items-center overflow-hidden pt-[calc(env(safe-area-inset-top)+5.5rem)]"
    >
      {/* Huge background name: sharp orange outline with a soft orange fill, drifting slowly.
          Brighter fill: change text-brand/25 to /35.  Thicker outline: change 2px to 3px.
          Fainter outline: change 0.9 to 0.6. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 flex select-none flex-col justify-center overflow-hidden font-black uppercase leading-[0.82] tracking-tight text-brand/25 [-webkit-text-stroke:2px_rgba(255,106,0,0.9)]"
        aria-hidden="true"
      >
        <DriftingWord word={profile.firstName} direction="left" seconds={45} />
        <DriftingWord word={profile.middleName} direction="right" seconds={55} />
      </motion.div>

      <Decorations />

      <div className="page-x relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 pb-16 md:grid-cols-[0.9fr_1.1fr] md:gap-8 lg:gap-16">
        {/* LEFT: portrait in a tilted orange frame */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mx-auto w-[62vw] max-w-[260px] sm:max-w-[300px] md:w-full md:max-w-[340px] lg:max-w-[400px] xl:max-w-[440px]"
        >
          {/* offset outline behind the frame */}
          <div
            className="absolute inset-0 translate-x-3 translate-y-3 -rotate-6 border-2 border-brand/50 sm:translate-x-5 sm:translate-y-5"
            aria-hidden="true"
          />
          {/* the tilted orange frame */}
          <div className="relative -rotate-6 bg-brand p-2 shadow-glow sm:p-3">
            <div className="aspect-[4/5] overflow-hidden bg-ink-card">
              <ImageWithFallback
                src={profile.portrait}
                alt={`Portrait of ${profile.fullName}`}
                hint="Put your photo at public/images/portrait.jpg"
                className="h-full w-full"
              />
            </div>
          </div>
        </motion.div>

        {/* RIGHT: text */}
        <div className="text-center md:text-left">
          {/* The typed lines. aria-label lets screen readers read the full name at once. */}
          <p
            aria-label="Hello, I'm"
            className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-white sm:text-base"
          >
            <TypedLine text="HELLO, I'M" delay={HELLO_AT} speed={75} />
          </p>

          <h1
            aria-label={`${profile.firstName} ${profile.middleName} ${profile.script}`}
            className="font-extrabold uppercase leading-[0.95]"
          >
            <span className="block text-[clamp(2.25rem,12.5vw,4rem)] text-white md:text-5xl lg:text-6xl xl:text-7xl">
              <TypedLine text={profile.firstName} delay={OBAZEE_AT} speed={75} />
            </span>
            <span className="block text-[clamp(2.25rem,12.5vw,4rem)] text-brand md:text-5xl lg:text-6xl xl:text-7xl">
              <TypedLine text={profile.middleName} delay={PHILOMENA_AT} speed={75} />
            </span>
            <span className="block font-script text-[clamp(2.5rem,12vw,4rem)] font-normal normal-case leading-none text-white md:text-5xl lg:text-6xl xl:text-7xl">
              <TypedLine text={profile.script} delay={EGHOSA_AT} speed={110} />
            </span>
          </h1>

          {/* Everything below fades in after the typing finishes */}
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.p
              variants={reveal}
              className="mt-5 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-white sm:text-sm md:justify-start md:tracking-[0.3em]"
            >
              <span className="h-px w-8 bg-brand sm:w-12" aria-hidden="true" />
              {profile.title}
            </motion.p>

            <motion.p
              variants={reveal}
              className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/70 md:mx-0"
            >
              {profile.intro}
            </motion.p>

            <motion.div
              variants={reveal}
              className="mt-7 flex flex-col items-stretch gap-3 min-[420px]:flex-row min-[420px]:justify-center md:justify-start"
            >
              <Button href="#projects">View My Work</Button>
              <Button href="#contact" variant="outline">
                Contact Me
              </Button>
            </motion.div>

            <motion.div variants={reveal} className="mt-7 flex justify-center md:justify-start">
              <SocialIcons />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}