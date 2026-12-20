import type { Job } from "../../data/content";
import Card from "../ui/Card";
import TagList from "../ui/TagList";

function JobBlock({ company, roles, period, summary, points, tech }: Job) {
  const [currentRole, ...earlierRoles] = roles;

  return (
    <Card
      aside={
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 md:pt-1 md:text-sm">
          {period}
        </p>
      }
    >
      <header>
        <h3 className="text-base font-medium text-slate-100 transition group-hover:text-accent md:text-lg">
          {currentRole} · {company}
        </h3>
        {earlierRoles.map((role) => (
          <p key={role} className="text-sm text-slate-500 md:text-base">
            Previously: {role}
          </p>
        ))}
      </header>

      <p className="text-sm leading-relaxed text-slate-400 md:text-base">
        {summary}
      </p>
      <TagList tags={tech} />

      {points.length > 1 && (
        <details className="collapsible group/details text-sm md:text-base">
          <summary className="flex list-none cursor-pointer items-center gap-2 text-accent">
            <span className="transition-transform group-open/details:rotate-90">
              ▸
            </span>
            Key contributions
          </summary>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-400 md:space-y-3">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </details>
      )}
    </Card>
  );
}

export default JobBlock;
