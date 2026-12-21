interface SectionTitleProps {
  eyebrow: string;
  title: string;
}

export default function SectionTitle({ eyebrow, title }: SectionTitleProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="mb-2 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand sm:text-sm">
        <span className="h-px w-8 bg-brand" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">{title}</h2>
    </div>
  );
}
