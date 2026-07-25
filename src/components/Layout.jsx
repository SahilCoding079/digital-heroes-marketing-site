import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { company, navigation } from '../content/siteContent';

const PageMeta = ({ pageTitle, description, slug }) => {
  const imageUrl = 'https://northstarai.example.com/og-image.svg';

  useEffect(() => {
    document.title = `${pageTitle} | ${company.name}`;
    document.documentElement.lang = 'en';

    const setMeta = (attr, content, property = false) => {
      const selector = property ? `meta[property="${attr}"]` : `meta[name="${attr}"]`;
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (property) {
          element.setAttribute('property', attr);
        } else {
          element.setAttribute('name', attr);
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMeta('description', description);
    setMeta('og:title', `${pageTitle} | ${company.name}`, true);
    setMeta('og:description', description, true);
    setMeta('og:type', 'website', true);
    setMeta('og:image', imageUrl, true);
    setMeta('og:url', `${company.url}${slug}`, true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', `${pageTitle} | ${company.name}`);
    setMeta('twitter:description', description);
    setMeta('twitter:image', imageUrl);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${company.url}${slug}`);
  }, [description, pageTitle, slug]);

  return null;
};

export const Layout = ({ children, pageContent }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <PageMeta pageTitle={pageContent.title} description={pageContent.description} slug={pageContent.slug} />
      {pageContent.schema ? (
        pageContent.schema.map((schema, index) => (
          <script key={`${schema['@type']}-${index}`} type="application/ld+json">
            {JSON.stringify(schema)}
          </script>
        ))
      ) : null}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-slate-950">
        Skip to main content
      </a>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-10">
            <Link to="/" className="max-w-full text-lg font-semibold tracking-tight text-white">
              {company.name}
            </Link>
            <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
              {navigation.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition ${isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className="hidden rounded-full border border-cyan-400/60 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20 focus-visible:ring-2 focus-visible:ring-cyan-300 sm:inline-flex"
              >
                Book a demo
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-slate-900/80 text-slate-100 transition hover:border-cyan-300 hover:text-cyan-200 focus-visible:ring-2 focus-visible:ring-cyan-300 md:hidden"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                aria-label="Toggle navigation"
              >
                <span className="text-xl" aria-hidden="true">☰</span>
              </button>
            </div>
          </div>
          {mobileMenuOpen ? (
            <div id="mobile-navigation" className="border-t border-white/10 bg-slate-950/95 px-4 py-4 md:hidden sm:px-6">
              <nav aria-label="Mobile" className="flex flex-col gap-3">
                {navigation.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `rounded-2xl px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-cyan-400/10 text-cyan-200' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  className="mt-2 rounded-full bg-cyan-400 px-4 py-2 text-center text-sm font-semibold text-slate-950 focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  Book a demo
                </Link>
              </nav>
            </div>
          ) : null}
        </header>

        <main id="main-content">
          {children}
        </main>

        <footer className="border-t border-white/10 bg-slate-950/90">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-400 sm:px-6 sm:text-base lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <p className="max-w-full">© 2026 {company.name}. Revenue intelligence for modern B2B teams.</p>
            <div className="flex flex-wrap gap-4">
              <a href="mailto:hello@northstarai.example.com" className="hover:text-white focus-visible:ring-2 focus-visible:ring-cyan-300">
                hello@northstarai.example.com
              </a>
              <a href="/contact" className="hover:text-white focus-visible:ring-2 focus-visible:ring-cyan-300">
                Contact us
              </a>
              <a
                href="https://digitalheroesco.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                Built for Digital Heroes Training Task
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};
