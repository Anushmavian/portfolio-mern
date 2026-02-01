import { Link } from "react-router-dom";

export const HomePage = () => {
  return (
    <section className="relative overflow-hidden py-10 md:py-16">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[480px] h-[480px] rounded-full bg-white/5 blur-3xl" />
        <div className="absolute top-1/2 -right-40 w-[420px] h-[420px] rounded-full bg-white/5 blur-3xl" />
      </div>

      {/* Content wrapper */}
      <div className="relative max-w-5xl mx-auto px-4 space-y-12">
        {/* Hero section */}
        <div className="grid gap-10 md:grid-cols-2 items-center">
          {/* Left: Intro text */}
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
              Full Stack Developer · MERN
            </p>

            <h1 className="text-3xl md:text-5xl font-semibold leading-tight">
              Hi, I&apos;m{" "}
              <span className="text-sky-400">Anushma</span> — I build scalable,
              tested web applications using{" "}
              <span className="underline decoration-sky-500">
                React, Node.js, JavaScript, Express &amp; MongoDB
              </span>
              .
            </h1>

            <p className="text-slate-300 max-w-xl">
              Full Stack Developer with experience across e-commerce and order
              management. I work mainly with React, Redux Toolkit, Node.js,
              Express, MongoDB, Jest, Docker and CI/CD pipelines.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="px-5 py-2.5 rounded-full bg-sky-500 hover:bg-sky-600 text-sm font-medium transition"
              >
                View Projects
              </Link>
              <Link
                to="/experience"
                className="px-5 py-2.5 rounded-full border border-slate-600 text-sm hover:bg-slate-800 transition"
              >
                View Experience
              </Link>
              <a
                href="/Anushma_Vibhu_Resume2026.docx"
                download
                className="px-5 py-2.5 rounded-full border border-slate-600 text-sm hover:bg-slate-800 transition"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right: Highlight card */}
          <div className="relative">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur shadow-lg shadow-black/40">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400 mb-4">
                Tech Stack
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm text-slate-100">
                <span>React</span>
                <span>TypeScript</span>
                <span>JavaScript (ES6+)</span>
                <span>Node.js</span>
                <span>Express</span>
                <span>MongoDB</span>
                <span>Redux Toolkit</span>
                <span>Jest · Docker</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick stats / highlights */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="border border-slate-800 rounded-2xl p-4">
            <p className="text-xs text-slate-400 mb-1">Core Stack</p>
            <p className="text-sm text-slate-200">
              React · Redux Toolkit · JavaScript · TypeScript · Node.js ·
              Express · MongoDB · Python
            </p>
          </div>
          <div className="border border-slate-800 rounded-2xl p-4">
            <p className="text-xs text-slate-400 mb-1">Cloud &amp; DevOps</p>
            <p className="text-sm text-slate-200">
              GitHub Actions · Docker · MongoDB Atlas · Vercel · Heroku · AWS
              (basic)
            </p>
          </div>
          <div className="border border-slate-800 rounded-2xl p-4">
            <p className="text-xs text-slate-400 mb-1">Domains</p>
            <p className="text-sm text-slate-200">
              E-commerce · Order Management · Content Management · Community
              Platforms
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
