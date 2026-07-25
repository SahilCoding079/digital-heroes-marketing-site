import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { Section } from '../components/Section';
import { homePageContent, company } from '../content/siteContent';

const HomePage = () => {
  const { hero, stats, features, testimonial, faq, cta } = homePageContent;

  return (
    <>
      <PageHero {...hero} />

      <Section eyebrow="Proof in motion" title="Built for teams that need clarity at speed" description="Northstar gives revenue leaders a living view of account momentum across the entire funnel.">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
              <p className="text-3xl font-semibold text-white">{stat.value}</p>
              <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Core capabilities" title="One platform for insight and execution" description="Bring every revenue signal into a coherent experience your team can rely on.">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="rounded-3xl border border-white/10 bg-slate-900/70 p-8">
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Customer story" title="Trusted by ambitious go-to-market teams" description="A faster, more accountable operating rhythm starts with shared context.">
        <blockquote className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-8 text-lg leading-8 text-slate-100">
          “{testimonial.quote}”
          <footer className="mt-6 text-sm text-slate-300">
            <strong className="text-white">{testimonial.author}</strong> — {testimonial.role}
          </footer>
        </blockquote>
      </Section>

      <Section eyebrow="Frequently asked questions" title="Questions teams ask before they switch" description="A quick overview of onboarding, integrations, and customization.">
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
        <div className="rounded-3xl border border-cyan-400/20 bg-linear-to-br from-cyan-500/10 via-slate-900/80 to-slate-900/80 p-8 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold text-white">{cta.title}</h2>
              <p className="mt-3 text-lg text-slate-300">{cta.description}</p>
            </div>
            <Link to={cta.href} className="inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300">
              {cta.label}
            </Link>
          </div>
        </div>
      </Section>

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: company.name,
          url: company.url,
          description: company.description,
        })}
      </script>
    </>
  );
};

export default HomePage;
