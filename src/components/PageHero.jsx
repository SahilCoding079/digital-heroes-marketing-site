import { Link } from 'react-router-dom';

export const PageHero = ({ eyebrow, title, description, primaryCta, secondaryCta }) => (
  <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
      <div className="max-w-3xl">
        {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">{eyebrow}</p> : null}
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-6xl">
          {title}
        </h1>
        {description ? <p className="mt-6 text-base leading-8 text-slate-300 sm:text-lg sm:text-xl">{description}</p> : null}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {primaryCta ? (
            <Link
              to={primaryCta.href}
              className="w-full rounded-full bg-cyan-400 px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300 sm:w-auto"
            >
              {primaryCta.label}
            </Link>
          ) : null}
          {secondaryCta ? (
            <Link
              to={secondaryCta.href}
              className="w-full rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200 focus-visible:ring-2 focus-visible:ring-cyan-300 sm:w-auto"
            >
              {secondaryCta.label}
            </Link>
          ) : null}
        </div>
      </div>
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/40 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Why teams choose it</p>
        <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
          <li>• Connects your existing CRM, support, and product data.</li>
          <li>• Gives every team a clear next action to keep deals moving.</li>
          <li>• Makes forecast reviews faster with explainable signals.</li>
        </ul>
      </div>
    </div>
  </section>
);
