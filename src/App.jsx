
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { homePageContent, productPageContent, pricingPageContent, contactPageContent } from './content/siteContent';

const HomePage = lazy(() => import('./pages/HomePage'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const RouteFallback = () => (
  <div className="mx-auto max-w-6xl px-6 py-24 text-sm text-slate-400 sm:px-8 lg:px-10">Loading page…</div>
);

const App = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Layout pageContent={homePageContent}><HomePage /></Layout>} />
          <Route path="/product" element={<Layout pageContent={productPageContent}><ProductPage /></Layout>} />
          <Route path="/pricing" element={<Layout pageContent={pricingPageContent}><PricingPage /></Layout>} />
          <Route path="/contact" element={<Layout pageContent={contactPageContent}><ContactPage /></Layout>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
