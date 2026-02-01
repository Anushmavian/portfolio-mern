export const SkillsPage = () => {
  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-semibold mb-1">Skills & Tools</h2>
        <p className="text-sm text-slate-400">
          Frontend, backend, databases, testing, cloud and DevOps.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="border border-slate-800 rounded-2xl p-4">
          <h3 className="text-sm font-semibold mb-2">Frontend</h3>
          <p className="text-sm text-slate-300">
            React, Redux, Redux Toolkit, TypeScript, JavaScript (ES6+), HTML5,
            CSS3, Bootstrap, Tailwind CSS, Vite.
          </p>
        </div>
        <div className="border border-slate-800 rounded-2xl p-4">
          <h3 className="text-sm font-semibold mb-2">Backend</h3>
          <p className="text-sm text-slate-300">
            Node.js, Express.js, Python,  REST APIs, JWT Auth, Middleware, RBAC, Flask.
          </p>
        </div>
        <div className="border border-slate-800 rounded-2xl p-4">
          <h3 className="text-sm font-semibold mb-2">Databases & Cloud</h3>
          <p className="text-sm text-slate-300">
            MongoDB, Mongoose, MySQL, MongoDB Atlas, AWS (basic),
            Heroku, Vercel, Docker.
          </p>
        </div>
        <div className="border border-slate-800 rounded-2xl p-4">
          <h3 className="text-sm font-semibold mb-2">Testing & DevOps</h3>
          <p className="text-sm text-slate-300">
            Jest, React Testing Library, Postman, Git, GitHub, GitHub Actions,
            CI/CD pipelines.
          </p>
        </div>
      </div>
    </section>
  );
};
