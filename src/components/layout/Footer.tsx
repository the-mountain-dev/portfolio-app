import SocialLinks from "../ui/SocialLinks";
import { FaExternalLinkAlt } from "react-icons/fa";

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="px-6 pb-6">
      <div className="mx-auto max-w-5xl border-t border-slate-800 pt-6 text-center text-slate-500">
        <SocialLinks
          iconSize={24}
          className="mb-6 justify-center gap-6 xl:hidden"
        />
        <p>Created by Krzysztof Góra 🏔 · {currentYear}</p>
        <p className="mt-1">
          Built with React & Tailwind CSS ·{" "}
          <a
            href="https://github.com/the-mountain-dev/portfolio-app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition hover:text-accent"
          >
            Source
            <FaExternalLinkAlt className="size-3" aria-hidden="true" />
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
