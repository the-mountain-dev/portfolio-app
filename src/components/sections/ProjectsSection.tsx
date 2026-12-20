import { projects } from "../../data/content";
import Section from "../ui/Section";
import Project from "./Project";

function ProjectsSection() {
  return (
    <Section id="projects" title="Some of My Personal Projects" number="03.">
      <div className="space-y-6">
        {projects.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </Section>
  );
}

export default ProjectsSection;
