import { useEffect, useState } from "react";
import api from "../services/api";

interface Experience {
  _id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  techStack: string[];
  highlights: string[];
}

export const ExperiencePage = () => {
  const [items, setItems] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<Experience[]>("/experience")
      .then((res) => setItems(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-slate-400">Loading experience…</p>;
  }

  return (
    <section className="space-y-10">
      {/* Page header */}
      <header className="space-y-2">
        <h2 className="text-2xl md:text-3xl font-semibold text-white">
          Experience
        </h2>
        <p className="text-slate-400 max-w-2xl">
          Professional experience across full-stack, backend and frontend
          roles, working on e-commerce, order management, academic and
          content-driven platforms.
        </p>
      </header>

      {/* Experience list */}
      <div className="space-y-6">
        {items.map((exp) => (
          <article
            key={exp._id}
            className="bg-white text-slate-900 rounded-3xl p-6 border border-white/10 shadow-lg shadow-black/40 transition
                       hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Top row: role + company + period */}
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold">{exp.role}</h3>
                <p className="text-sm text-slate-600">{exp.company}</p>
              </div>
              <div className="text-xs text-slate-500">
                <p>{exp.period}</p>
                <p>{exp.location}</p>
              </div>
            </div>

            {/* Highlights */}
            {exp.highlights && exp.highlights.length > 0 && (
              <ul className="list-disc list-inside text-sm text-slate-700 space-y-1 mb-4">
                {exp.highlights.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
            )}

            {/* Tech stack */}
            {exp.techStack && exp.techStack.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {exp.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};
