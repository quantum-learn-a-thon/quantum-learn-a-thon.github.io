import type { ReactNode } from "react";
import Reveal from "@/components/motion/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <p className={`flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-cyan-300 uppercase ${center ? "justify-center" : ""}`}>
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-300" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="font-display mt-4 text-3xl leading-tight font-semibold tracking-tight text-white sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={160}>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
