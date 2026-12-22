import { EYEBROW } from "@/lib/ui";

export function SectionIntro({
  eyebrow,
  title,
  subtitle,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <p className={EYEBROW}>{eyebrow}</p> : null}
      <h2 className="mt-2 text-[clamp(1.75rem,4.5vw,2.5rem)] font-bold leading-tight tracking-[-0.03em] text-ink [text-wrap:balance]">{title}</h2>
      {subtitle ? <p className="mt-3 text-base leading-relaxed text-stone sm:text-lg">{subtitle}</p> : null}
    </div>
  );
}
