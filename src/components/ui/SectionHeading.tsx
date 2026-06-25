type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, description, align = "left", light = false }: Props) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";
  const textClass = light ? "text-white" : "text-trustBlue-900";
  const descClass = light ? "text-slate-200" : "text-slate-600";

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow ? (
        <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${light ? "text-emeraldSoft-300" : "text-emeraldSoft-600"}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`mt-2 text-3xl font-bold tracking-tight md:text-4xl ${textClass}`}>{title}</h2>
      {description ? <p className={`mt-3 text-base leading-7 ${descClass}`}>{description}</p> : null}
    </div>
  );
}
