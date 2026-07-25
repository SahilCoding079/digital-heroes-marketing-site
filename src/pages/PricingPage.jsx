import { PageHero } from '../components/PageHero';
import { Section } from '../components/Section';
import { pricingPageContent } from '../content/siteContent';

const PricingPage = () => {
  const { hero, plans, faq, cta } = pricingPageContent;

  return (
    <>
      <PageHero {...hero} />

      <Section eyebrow="Plans" title="Choose a package that supports your growth curve" description="Every plan includes the core platform with flexible controls for scale and governance.">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className="flex h-full flex-col rounded-3xl border border-white/10 bg-slate-900/70 p-8">
              <div>
                <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{plan.description}</p>
              </div>
              <p className="mt-8 text-4xl font-semibold text-white">{plan.price}</p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Pricing questions teams often ask" description="From onboarding to expansion, we make it easy to align pricing with your rollout timeline.">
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

export default PricingPage;
