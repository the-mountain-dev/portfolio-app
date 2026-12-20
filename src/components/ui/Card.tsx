import type { ReactNode } from "react";

interface CardProps {
  aside: ReactNode;
  asideClassName?: string;
  children: ReactNode;
}

function Card({ aside, asideClassName = "md:w-44", children }: CardProps) {
  return (
    <article className="group rounded-lg p-4 transition hover:bg-slate-800/50 md:flex md:gap-10 md:p-6">
      <div className={`mb-3 md:mb-0 md:shrink-0 ${asideClassName}`}>
        {aside}
      </div>
      <div className="space-y-3">{children}</div>
    </article>
  );
}

export default Card;
