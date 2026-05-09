type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  eyebrowClassName = "text-indigo-600",
  titleClassName = "text-slate-900",
  descriptionClassName = "text-slate-600",
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p
        className={`text-sm font-semibold uppercase tracking-[0.2em] ${eyebrowClassName}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 text-3xl font-semibold tracking-tight sm:text-4xl ${titleClassName}`}
      >
        {title}
      </h2>
      <p className={`mt-4 text-base leading-7 sm:text-lg ${descriptionClassName}`}>
        {description}
      </p>
    </div>
  );
}
