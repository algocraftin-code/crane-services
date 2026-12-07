import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DEFAULT_BUSINESS_CONFIG } from './config/businessConfig';
import {
  DEFAULT_MEDIA_CONFIG,
  STORAGE_KEYS,
  loadStoredJson,
  saveStoredJson,
} from './config/imageConfig';
import { INITIAL_CRANES, INITIAL_SERVICES, GALLERY_PHOTOS } from './data/initialData';
import { fetchCranes, fetchQuotes } from './services/api';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import EquipmentPage from './pages/EquipmentPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import QuotePage from './pages/QuotePage';
import AdminPage from './pages/AdminPage';

const SAMPLE_QUOTES = [
  {
    id: 101,
    customerName: 'Mahesh Agro Industries',
    mobileNumber: '+91-9822011223',
    email: 'ops@maheshagro.in',
    serviceRequired: 'Farana Crane Services',
    craneType: 'Escorts F15 4x4 Farana (14 Tons)',
    projectLocation: 'Barshi MIDC Sector B',
    requiredDate: '2026-12-15',
    rentalDuration: '2 - 5 Days',
    projectDescription: 'Heavy industrial boiler and steel beam shifting.',
    status: 'NEW',
  },
];

export default function App() {
  const [config, setConfig] = useState(() =>
    loadStoredJson(STORAGE_KEYS.CONFIG, DEFAULT_BUSINESS_CONFIG)
  );
  const [media, setMedia] = useState(() =>
    loadStoredJson(STORAGE_KEYS.MEDIA, DEFAULT_MEDIA_CONFIG)
  );
  const [cranes, setCranes] = useState(() =>
    loadStoredJson(STORAGE_KEYS.CRANES, INITIAL_CRANES)
  );
  const [gallery, setGallery] = useState(() =>
    loadStoredJson(STORAGE_KEYS.GALLERY, GALLERY_PHOTOS)
  );
  const [services, setServices] = useState(() =>
    loadStoredJson(STORAGE_KEYS.SERVICES, INITIAL_SERVICES)
  );
  const [quotes, setQuotes] = useState(SAMPLE_QUOTES);
  const [backendLive, setBackendLive] = useState(false);

  useEffect(() => {
    saveStoredJson(STORAGE_KEYS.CONFIG, config);
  }, [config]);

  useEffect(() => {
    saveStoredJson(STORAGE_KEYS.MEDIA, media);
  }, [media]);

  useEffect(() => {
    saveStoredJson(STORAGE_KEYS.CRANES, cranes);
  }, [cranes]);

  useEffect(() => {
    saveStoredJson(STORAGE_KEYS.GALLERY, gallery);
  }, [gallery]);

  useEffect(() => {
    saveStoredJson(STORAGE_KEYS.SERVICES, services);
  }, [services]);

  useEffect(() => {
    let active = true;
    Promise.allSettled([fetchCranes(), fetchQuotes()]).then(([craneRes, quoteRes]) => {
      if (!active) return;
      if (
        craneRes.status === 'fulfilled' &&
        Array.isArray(craneRes.value) &&
        craneRes.value.length > 0
      ) {
        const stored = loadStoredJson(STORAGE_KEYS.CRANES, null);
        if (!stored) setCranes(craneRes.value);
        setBackendLive(true);
      }
      if (quoteRes.status === 'fulfilled' && Array.isArray(quoteRes.value)) {
        if (quoteRes.value.length > 0) setQuotes(quoteRes.value);
        setBackendLive(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const availableCount = cranes.filter((c) => c.status === 'AVAILABLE').length;

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#0B0F17] text-slate-100">
        <Navbar config={config} availableCount={availableCount} />
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  config={config}
                  cranes={cranes}
                  services={services}
                  media={media}
                  gallery={gallery}
                />
              }
            />
            <Route
              path="/about"
              element={<AboutPage config={config} media={media} />}
            />
            <Route
              path="/services"
              element={<ServicesPage config={config} services={services} />}
            />
            <Route path="/equipment" element={<EquipmentPage cranes={cranes} />} />
            <Route path="/gallery" element={<GalleryPage gallery={gallery} />} />
            <Route path="/contact" element={<ContactPage config={config} />} />
            <Route
              path="/quote"
              element={
                <QuotePage
                  config={config}
                  services={services}
                  cranes={cranes}
                  onAddLocalQuote={(q) => setQuotes((prev) => [q, ...prev])}
                />
              }
            />
            <Route
              path="/admin"
              element={
                <AdminPage
                  config={config}
                  setConfig={setConfig}
                  cranes={cranes}
                  setCranes={setCranes}
                  services={services}
                  setServices={setServices}
                  quotes={quotes}
                  setQuotes={setQuotes}
                  media={media}
                  setMedia={setMedia}
                  gallery={gallery}
                  setGallery={setGallery}
                  backendLive={backendLive}
                />
              }
            />
          </Routes>
        </main>
        <Footer config={config} />
        <FloatingActions config={config} />
      </div>
    </BrowserRouter>
  );
}
