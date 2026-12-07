import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DEFAULT_BUSINESS_CONFIG } from './config/businessConfig';
import { INITIAL_CRANES, INITIAL_SERVICES } from './data/initialData';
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

export default function App() {
  const [config, setConfig] = useState(DEFAULT_BUSINESS_CONFIG);
  const [cranes, setCranes] = useState(INITIAL_CRANES);
  const [services] = useState(INITIAL_SERVICES);
  const [quotes, setQuotes] = useState([
    {
      id: 101,
      customerName: '[SAMPLE_CLIENT]',
      mobileNumber: '+91-XXXXXXXXXX',
      email: 'client@example.com',
      serviceRequired: 'Farana Crane Services',
      craneType: 'ACE FX 150 Farana ([CAPACITY_TONS])',
      projectLocation: '[INDUSTRIAL_SITE_LOCATION]',
      requiredDate: '2026-12-15',
      rentalDuration: '2 - 5 Days',
      projectDescription: 'Heavy industrial machinery shifting and placement.',
      status: 'NEW'
    }
  ]);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#090D16] text-slate-100">
        <Navbar config={config} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage config={config} cranes={cranes} services={services} />} />
            <Route path="/about" element={<AboutPage config={config} />} />
            <Route path="/services" element={<ServicesPage config={config} services={services} />} />
            <Route path="/equipment" element={<EquipmentPage cranes={cranes} />} />
            <Route path="/gallery" element={<GalleryPage />} />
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
                  quotes={quotes}
                  setQuotes={setQuotes}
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
