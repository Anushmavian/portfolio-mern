export const ContactPage = () => {
  return (
    <section className="space-y-6 max-w-lg">
      <header>
        <h2 className="text-2xl font-semibold mb-1">Contact</h2>
      </header>

      <form className="space-y-4">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Name</label>
          <input
            type="text"
            className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Email</label>
          <input
            type="email"
            className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Message</label>
          <textarea
            rows={4}
            className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-full bg-sky-500 hover:bg-sky-600 text-sm font-medium"
        >
          Send message
        </button>
      </form>
    </section>
  );
};
