import { FaExternalLinkAlt } from "react-icons/fa";

import type { ProjectData } from "../../data/content";
import Card from "../ui/Card";
import TagList from "../ui/TagList";

function Project({ title, description, tech, link, imgLink }: ProjectData) {
  return (
    <Card
      asideClassName="md:w-64"
      aside={
        <img
          src={imgLink}
          alt={`Screenshot of ${title}`}
          className="w-full rounded border border-slate-700"
        />
      }
    >
      <h3>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-base uppercase font-medium text-slate-100 transition group-hover:text-accent md:text-lg"
        >
          {title}
          <FaExternalLinkAlt
            aria-hidden="true"
            className="size-3 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </h3>
      <p className="text-sm leading-relaxed text-slate-400 md:text-base">
        {description}
      </p>

      <TagList tags={tech} />
    </Card>
  );
}

export default Project;
