import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import App from './App.tsx';
import { LanguageProvider } from './context/LanguageContext.tsx';
import Booking from './pages/booking.tsx';
import AboutUs from './pages/about_us.tsx';
import Terms from './pages/terms.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/terms" element={<Terms />} />
          {/* Cualquier ruta desconocida vuelve al inicio en vez de mostrar una página en blanco */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
);
