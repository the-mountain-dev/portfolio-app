import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks, resumeUrl } from "../../data/content";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-900/80 backdrop-blur">
      <div className="mx-auto font-mono flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#"
          aria-label="Back to top"
          className="group grid overflow-hidden text-2xl font-bold text-accent"
        >
          <span className="col-start-1 row-start-1 transition duration-300 group-hover:-translate-y-full group-hover:opacity-0 group-focus-visible:-translate-y-full group-focus-visible:opacity-0 motion-reduce:transition-none">
            KG
          </span>
          <span className="col-start-1 row-start-1 translate-y-full whitespace-nowrap opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
            the-mountain-dev
          </span>
        </a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl text-accent md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>

        <ul
          onClick={() => setIsOpen(false)}
          className={`${isOpen ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-4 border-b border-slate-800 bg-slate-900 px-6 py-4 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
        >
          {navLinks.map(({ label, id, number }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="relative inline-flex items-baseline gap-1 text-slate-300 transition hover:text-accent after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:after:scale-x-100"
              >
                <span className="text-accent" aria-hidden="true">
                  {number}
                </span>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-3 py-1.5 rounded border border-accent text-accent transition hover:bg-accent/20 hover:shadow-[0_0_16px_-2px_var(--color-accent)]"
            >
              Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
