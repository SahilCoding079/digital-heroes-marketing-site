import { PageHero } from '../components/PageHero';
import { Section } from '../components/Section';
import { contactPageContent, company } from '../content/siteContent';

const ContactPage = () => {
  const { hero, contactMethods, faq } = contactPageContent;

  return (
    <>
      <PageHero {...hero} />

      <Section eyebrow="Get in touch" title="Start the conversation with your revenue team" description="Share a few details and we will reach out with a tailored overview and recommended rollout plan.">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)]">
          <form className="rounded-3xl border border-white/10 bg-slate-900/70 p-8" aria-label="Contact sales form">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-200">Name</label>
                <input id="name" name="name" type="text" className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white focus-visible:ring-2 focus-visible:ring-cyan-300" required />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">Work email</label>
                <input id="email" name="email" type="email" className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white focus-visible:ring-2 focus-visible:ring-cyan-300" required />
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="company" className="mb-2 block text-sm font-medium text-slate-200">Company</label>
              <input id="company" name="company" type="text" className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white focus-visible:ring-2 focus-visible:ring-cyan-300" />
            </div>
            <div className="mt-6">
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-200">How can we help?</label>
              <textarea id="message" name="message" rows="5" className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white focus-visible:ring-2 focus-visible:ring-cyan-300" required />
            </div>
            <button type="submit" className="mt-6 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-300">
              Request a demo
            </button>
          </form>

          <aside className="space-y-4">
            {contactMethods.map((method) => (
              <div key={method.title} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{method.title}</p>
                <p className="mt-3 text-lg text-white">{method.value}</p>
              </div>
            ))}
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">About {company.name}</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{company.description}</p>
            </div>
          </aside>
        </div>
      </Section>

      <Section eyebrow="FAQ" title="What to expect after you reach out" description="We will help you evaluate the product, map your workflow, and identify the right rollout path.">
        <div className="space-y-4">
          {faq.map((item) => (
            <details key={item.question} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
              <summary className="cursor-pointer text-base font-semibold text-white">{item.question}</summary>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
};

export default ContactPage;
