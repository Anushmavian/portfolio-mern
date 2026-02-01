import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";

const navLinkBase =
  "text-sm md:text-base px-3 py-1 rounded-full transition hover:bg-slate-800";
const navLinkActive = "bg-white text-slate-950";
const navLinkInactive = "text-slate-300";


export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex flex-col leading-tight">
            <span className="font-semibold text-xl md:text-2xl tracking-tight text-white">
              Anushma Vibhu
            </span>
            <span className="text-xs md:text-sm text-slate-400">
              Full Stack Developer · React · Node.js . Javascript
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {/* Navigation */}
            <nav className="flex gap-2">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `${navLinkBase} ${
                    isActive ? navLinkActive : navLinkInactive
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/experience"
                className={({ isActive }) =>
                  `${navLinkBase} ${
                    isActive ? navLinkActive : navLinkInactive
                  }`
                }
              >
                Experience
              </NavLink>
              <NavLink
                to="/projects"
                className={({ isActive }) =>
                  `${navLinkBase} ${
                    isActive ? navLinkActive : navLinkInactive
                  }`
                }
              >
                Projects
              </NavLink>
              <NavLink
                to="/skills"
                className={({ isActive }) =>
                  `${navLinkBase} ${
                    isActive ? navLinkActive : navLinkInactive
                  }`
                }
              >
                Skills
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `${navLinkBase} ${
                    isActive ? navLinkActive : navLinkInactive
                  }`
                }
              >
                Contact
              </NavLink>
            </nav>

            {/* LinkedIn */}
            <div className="hidden md:flex items-center text-xs text-slate-400">
              <a
                href="https://www.linkedin.com/in/anushma-vibhu-67094518b/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-sky-400 transition"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-4 py-6">{children}</div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-4 text-xs text-center text-slate-500">
        <div className="max-w-5xl mx-auto px-4 flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Anushma Vibhu</span>
          <span>Built with MERN · Deployed to Vercel / Render</span>
        </div>
      </footer>
    </div>
  );
};
