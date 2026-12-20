import { experience } from "../../data/content";
import Section from "../ui/Section";
import JobBlock from "./JobBlock";

function Experience() {
  return (
    <Section id="experience" title="My Professional Experience" number="02.">
      <div className="space-y-6">
        {experience.map((job) => (
          <JobBlock key={`${job.company}-${job.period}`} {...job} />
        ))}
      </div>
    </Section>
  );
}

export default Experience;
