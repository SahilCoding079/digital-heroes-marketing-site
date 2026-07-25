export const Section = ({ eyebrow, title, description, children, className = '' }) => (
  <section className={`mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10 ${className}`}>
    <div className="max-w-3xl">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p> : null}
      {title ? <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">{title}</h2> : null}
      {description ? <p className="mt-4 text-lg leading-8 text-slate-300">{description}</p> : null}
    </div>
    {children ? <div className="mt-10">{children}</div> : null}
  </section>
);
