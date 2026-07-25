import { PageHero } from '../components/PageHero';
import { Section } from '../components/Section';
import { productPageContent } from '../content/siteContent';

const ProductPage = () => {
  const { hero, modules, outcomes, faq, cta } = productPageContent;

  return (
    <>
      <PageHero {...hero} />

      <Section eyebrow="What the platform does" title="Purpose-built for revenue motion clarity" description="Northstar helps teams understand where momentum is building and what action to take next.">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((module) => (
            <article key={module.title} className="rounded-3xl border border-white/10 bg-slate-900/70 p-8">
              <h3 className="text-xl font-semibold text-white">{module.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{module.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Business impact" title="Turn insight into a repeatable operating rhythm" description="Teams move faster because the platform surfaces the right signal at the right time.">
        <ul className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/70 p-8">
          {outcomes.map((outcome) => (
            <li key={outcome} className="flex items-start gap-3 text-sm leading-7 text-slate-300">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" aria-hidden="true" />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="FAQ" title="Common product questions" description="A practical view of security, fit, and rollout.">
        <div className="space-y-4">
          {faq.map((item) => (
            <details key={item.question} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
              <summary className="cursor-pointer text-base font-semibold text-white">{item.question}</summary>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section className="pb-24">
        <div className="rounded-3xl border border-cyan-400/20 bg-slate-900/80 p-8 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold text-white">{cta.title}</h2>
              <p className="mt-3 text-lg text-slate-300">{cta.description}</p>
            </div>
            <a href={cta.href} className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300">
              {cta.label}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
};

export default ProductPage;
