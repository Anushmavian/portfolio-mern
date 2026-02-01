import { useEffect, useState } from "react";
import api from "../services/api";

interface Project {
  _id: string;
  title: string;
  role: string;
  company: string;
  period: string;
  techStack: string[];
  summary: string;
}

export const ProjectsPage = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<Project[]>("/projects")
      .then((res) => setProjects(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-slate-400">Loading projects…</p>;
  }

  return (
    <section className="space-y-10">
      {/* Page header */}
      <header className="space-y-2">
        <h2 className="text-2xl md:text-3xl font-semibold text-white">
          Projects
        </h2>
      </header>

      {/* Projects grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project._id}
            className="group bg-white text-slate-900 rounded-3xl p-6 border border-white/10 shadow-lg shadow-black/40 transition
                       hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Title */}
            <h3 className="text-lg font-semibold mb-1">
              {project.title}
            </h3>

            {/* Role + Company */}
            <p className="text-sm text-slate-600 mb-3">
              {project.role} · {project.company}
            </p>

            {/* Summary */}
            <p className="text-sm text-slate-700 mb-4 leading-relaxed">
              {project.summary}
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
