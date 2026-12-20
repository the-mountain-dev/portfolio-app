import { socials } from "../../data/content";

interface SocialLinksProps {
  iconSize?: number;
  className?: string;
}

function SocialLinks({ iconSize = 24, className = "" }: SocialLinksProps) {
  return (
    <ul className={`flex items-center ${className}`}>
      {socials.map(({ name, url, icon: Icon }) => (
        <li key={name}>
          <a
            href={url}
            aria-label={name}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-1 text-slate-400 transition hover:-translate-y-1 hover:text-accent hover:drop-shadow-[0_0_8px_var(--color-accent)]"
          >
            <Icon size={iconSize} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
