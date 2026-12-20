import Section from "../ui/Section";
import { socials } from "../../data/content";

const contactLinks = socials.filter((s) => s.handle);

function Contact() {
  return (
    <Section id="contact" title="Let's get in touch!" number="04.">
      <div className="mx-auto max-w-xl text-center">
        <p className="mb-10 text-lg text-slate-400">
          I'm always happy to chat about projects, ideas, or opportunities. The
          best way to reach me is through social media.
        </p>

        <ul className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          {contactLinks.map(({ name, url, icon: Icon, handle }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-lg border border-slate-700 px-6 py-4 text-left transition hover:-translate-y-1 hover:border-accent/60 hover:bg-slate-800/50 hover:shadow-[0_0_24px_-6px_var(--color-accent)]"
              >
                <Icon className="size-7 text-slate-400 transition group-hover:text-accent" />
                <span>
                  <span className="block font-mono text-xs uppercase tracking-wide text-slate-500">
                    {name}
                  </span>
                  <span className="block font-medium text-slate-100 transition group-hover:text-accent">
                    {handle}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default Contact;
