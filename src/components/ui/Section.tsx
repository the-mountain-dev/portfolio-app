import type { ReactNode } from "react";
import useInView from "../../hooks/useInView";

interface SectionProps {
  id: string;
  title: string;
  number: string;
  children: ReactNode;
}

function Section({ id, title, number, children }: SectionProps) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <section
      id={id}
      ref={ref}
      className={`scroll-mt-20 py-18 transition duration-700 motion-reduce:transition-none ${inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
    >
      <div className="mb-8 flex items-center gap-4">
        <h2 className="flex items-baseline gap-3">
          <span className="font-mono font-normal text-accent">{number}</span>
          {title}
        </h2>

        <div className="h-px flex-1 bg-linear-to-r from-accent/50 to-transparent" />
      </div>
      {children}
    </section>
  );
}

export default Section;
