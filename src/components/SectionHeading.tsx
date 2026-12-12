import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <div
          className={
            center
              ? "inline-flex items-center justify-center gap-3"
              : "inline-flex items-center gap-3"
          }
        >
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#F59E0B]" aria-hidden="true" />
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F59E0B]">
            {eyebrow}
          </p>
          <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#F59E0B]" aria-hidden="true" />
        </div>
      )}
      <h2 className="mt-3.5 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">{description}</p>
      )}
    </div>
  );
}
