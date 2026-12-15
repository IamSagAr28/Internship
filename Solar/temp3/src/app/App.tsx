import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { CartProvider } from '../contexts/CartContext';
import { AuthProvider } from '../contexts/AuthContext';
import { AdminDataProvider } from '../contexts/AdminDataContext';
import { Navigation } from './components/Navigation';
import { ScrollToTop } from './components/ScrollToTop';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { SolarCalculator } from './pages/SolarCalculator';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Footer } from './components/Footer';
import { FloatingChatbot } from './components/FloatingChatbot';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { MarketerDashboard } from './pages/MarketerDashboard';
import { TelecallerDashboard } from './pages/TelecallerDashboard';
import { OnGridQuotationPage } from './pages/OnGridQuotation';
import { OffGridQuotationPage } from './pages/OffGridQuotation';
import { SolarWaterPumpQuotationPage } from './pages/SolarWaterPumpQuotation';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* AdminDataProvider wraps everything so both admin & marketer dashboards
          can share the same data store (localStorage-backed). */}
      <AdminDataProvider>
        <AuthProvider>
          <CartProvider>

            {/* ── Public website routes ── */}
            <Routes>
              {/* Public pages — include Navigation + Footer */}
              <Route path="/" element={<><Navigation /><Home /><Footer /><FloatingChatbot /></>} />
              <Route path="/products" element={<><Navigation /><Shop /><Footer /></>} />
              <Route path="/product/:id" element={<><Navigation /><ProductDetail /><Footer /></>} />
              <Route path="/cart" element={<><Navigation /><Cart /><Footer /></>} />
              <Route path="/checkout" element={<><Navigation /><Checkout /><Footer /></>} />
              <Route path="/calculator" element={<><Navigation /><SolarCalculator /><Footer /></>} />
              <Route path="/about" element={<><Navigation /><About /><Footer /></>} />
              <Route path="/contact" element={<><Navigation /><Contact /><Footer /></>} />

              {/* ── Admin login (shared entry point) ── */}
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* ── Protected: Main Admin ── */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              {/* ── Protected: Marketer Sub-Admin ── */}
              <Route
                path="/marketer/dashboard"
                element={
                  <ProtectedRoute requiredRole="marketer">
                    <MarketerDashboard />
                  </ProtectedRoute>
                }
              />

              {/* ── Protected: Telecaller (Read-Only) ── */}
              <Route
                path="/telecaller/dashboard"
                element={
                  <ProtectedRoute requiredRole="telecaller">
                    <TelecallerDashboard />
                  </ProtectedRoute>
                }
              />

              {/* ── Protected: On-Grid Quotation ── */}
              <Route
                path="/admin/quotations/ongrid"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <OnGridQuotationPage />
                  </ProtectedRoute>
                }
              />

              {/* ── Protected: Off-Grid Quotation ── */}
              <Route
                path="/admin/quotations/offgrid"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <OffGridQuotationPage />
                  </ProtectedRoute>
                }
              />

              {/* ── Protected: Solar Water Pump Quotation ── */}
              <Route
                path="/admin/quotations/swp"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <SolarWaterPumpQuotationPage />
                  </ProtectedRoute>
                }
              />
            </Routes>

            <Toaster position="top-right" richColors />
          </CartProvider>
        </AuthProvider>
      </AdminDataProvider>
    </BrowserRouter>
  );
}
