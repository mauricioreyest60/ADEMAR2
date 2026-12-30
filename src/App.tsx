/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { HistoryPage } from './pages/HistoryPage';
import { PricingPage } from './pages/PricingPage';
import { AptosPage } from './pages/AptosPage';
import { AmenitiesPage } from './pages/AmenitiesPage';
import { LoginPage } from './pages/LoginPage';
import { LegalPage } from './pages/LegalPage';
import { InvestmentPage } from './pages/InvestmentPage';
import { ContactPage } from './pages/ContactPage';
import { DashboardPage } from './pages/DashboardPage';
import { QRPage } from './pages/QRPage';
import { MobileBottomNav } from './components/MobileBottomNav';

import { BillboardPage } from './pages/BillboardPage';
import { KellyPage } from './pages/KellyPage';
import { CarlosPage } from './pages/CarlosPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ErrorBoundary } from './components/ErrorBoundary';

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    if (pathname === '/' && hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }, 300);
      }
    }
  }, [pathname, hash]);

  return null;
}

function AppContent() {
  const location = useLocation();
  const isQRPage = location.pathname.toLowerCase() === '/qr';
  const isVallaPage = location.pathname.toLowerCase() === '/valla';
  const hideChrome = isQRPage || isVallaPage;

  return (
    <div className={`min-h-screen bg-sand text-ocean selection:bg-gold selection:text-white ${!hideChrome ? 'pb-safe-nav md:pb-0' : ''}`}>
      {!hideChrome && <Navbar />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/aptos" element={<AptosPage />} />
        <Route path="/residencias" element={<AptosPage />} />
        <Route path="/amenidades" element={<AmenitiesPage />} />
        <Route path="/amenities" element={<AmenitiesPage />} />
        <Route path="/historia" element={<HistoryPage />} />
        <Route path="/precios" element={<PricingPage />} />
        <Route path="/inversion" element={<InvestmentPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/aviso-privacidad" element={<LegalPage />} />
        <Route path="/terminos-condiciones" element={<LegalPage />} />
        <Route path="/qr" element={<QRPage />} />
        <Route path="/QR" element={<QRPage />} />
        <Route path="/valla" element={<BillboardPage />} />
        <Route path="/kelly" element={<KellyPage />} />
        <Route path="/Kelly" element={<KellyPage />} />
        <Route path="/carlos" element={<CarlosPage />} />
        <Route path="/Carlos" element={<CarlosPage />} />
        {/* 404 Catch-All Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      
      {!hideChrome && (
        <footer className="py-8 bg-ocean text-sand/60 border-t border-white/10 text-center">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-base font-serif tracking-widest text-sand/90 font-bold uppercase mb-2">ADEMAR 2</div>
            <p className="text-[10px] uppercase tracking-widest opacity-60">
              © 2026 ADEMAR 2. Coveñas, Sucre • Primera Ensenada
            </p>
            <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap justify-center gap-8 text-[10px] uppercase tracking-widest font-semibold opacity-70">
              <Link to="/aviso-privacidad" className="hover:text-gold transition-colors">Aviso de Privacidad</Link>
              <Link to="/terminos-condiciones" className="hover:text-gold transition-colors">Términos y Condiciones</Link>
              <a href="https://wa.me/573502831256" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">WhatsApp Oficial</a>
            </div>
          </div>
        </footer>
      )}
      {!hideChrome && <MobileBottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToHash />
        <AppContent />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

