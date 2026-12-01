import type { ReactNode } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { LangProvider, useLang } from './i18n';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { ElementPage } from './pages/ElementPage';
import { SectionPage } from './pages/SectionPage';
import { SectionsPage } from './pages/SectionsPage';
import { ToolsPage } from './pages/ToolsPage';
import { BannerPage } from './pages/BannerPage';

function NotFound() {
  const { t } = useLang();
  return (
    <div className="section-head">
      <p className="eyebrow">404</p>
      <h1 className="display-2">{t('error')}</h1>
      <p className="lead">
        <Link to="/" className="link-arrow">{t('nav.home')} →</Link>
      </p>
    </div>
  );
}

const page = (node: ReactNode) => <Layout>{node}</Layout>;

export function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={page(<Home />)} />
          <Route path="/e/:sym" element={page(<ElementPage />)} />
          <Route path="/s/:slug" element={page(<SectionPage />)} />
          <Route path="/sections" element={page(<SectionsPage />)} />
          <Route path="/tools" element={page(<ToolsPage />)} />
          <Route path="/banner" element={page(<BannerPage />)} />
          <Route path="*" element={page(<NotFound />)} />
        </Routes>
      </BrowserRouter>
    </LangProvider>
  );
}
