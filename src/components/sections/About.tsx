import { profile, recentSkills } from "../../data/content";
import Highlighted from "../ui/Highlighted";
import Section from "../ui/Section";

import photo from "../../assets/portrait.jpg";

function About() {
  return (
    <Section id="about" title="A Little About Me" number="01.">
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-12">
        <div className="space-y-4 md:flex-1">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>
              <Highlighted text={paragraph} />
            </p>
          ))}

          <p>Some technology I've been working with recently:</p>
          <ul className="grid grid-cols-[repeat(2,max-content)] gap-x-10 gap-y-1">
            {recentSkills.map((skill) => (
              <li
                key={skill}
                className="relative pl-5 font-mono before:absolute before:left-0 before:text-accent before:content-['▹']"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="group relative w-full max-w-sm md:w-3/10 md:max-w-none md:shrink-0">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg border-2 border-accent/50 transition duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />

          <div className="relative overflow-hidden rounded-lg bg-slate-900 shadow-[0_0_25px_-10px_var(--color-accent)]">
            <img
              src={photo}
              alt="Portrait of Krzysztof Góra"
              className="aspect-square w-full object-cover "
            />
            <div className="absolute inset-0 bg-accent/60 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0" />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default About;
