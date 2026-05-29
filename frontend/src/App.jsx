import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/shared/ProtectedRoute';
import GuestRoute from './components/shared/GuestRoute';
import { Toaster } from 'sonner';

import HomePage from './pages/public/HomePage';
import VendorsPage from './pages/public/VendorsPage';
import VendorProfilePage from './pages/public/VendorProfilePage';

import LoginPage from './pages/auth/LoginPage';
import SignupVendorPage from './pages/auth/SignupVendorPage';
import SignupInstitutionPage from './pages/auth/SignupInstitutionPage';

import VendorDashboard from './pages/vendor/VendorDashboard';
import VendorProfileEdit from './pages/vendor/VendorProfileEdit';
import VendorLeads from './pages/vendor/VendorLeads';
import VendorServiceArea from './pages/vendor/VendorServiceArea';

import InstitutionDashboard from './pages/institution/InstitutionDashboard';
import InstitutionSearch from './pages/institution/InstitutionSearch';
import InstitutionEnquiries from './pages/institution/InstitutionEnquiries';
import InstitutionProfile from './pages/institution/InstitutionProfile';

const queryClient = new QueryClient();

function PublicLayout() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            
            {/* Routes only accessible if NOT logged in */}
            <Route element={<GuestRoute />}>
              <Route path="/auth/login" element={<LoginPage />} />
              <Route path="/auth/signup/vendor" element={<SignupVendorPage />} />
              <Route path="/auth/signup/institution" element={<SignupInstitutionPage />} />
            </Route>

            {/* Public routes accessible to anyone */}
            <Route path="/" element={<HomePage />} />
            <Route path="/vendors" element={<VendorsPage />} />
            <Route path="/vendors/:slug" element={<VendorProfilePage />} />

            <Route path="/vendor" element={<ProtectedRoute allowedRole="vendor"><Outlet /></ProtectedRoute>}>
              <Route path="dashboard" element={<VendorDashboard />} />
              <Route path="profile" element={<VendorProfileEdit />} />
              <Route path="leads" element={<VendorLeads />} />
              <Route path="service-area" element={<VendorServiceArea />} />
            </Route>

            <Route path="/institution" element={<ProtectedRoute allowedRole="institution"><Outlet /></ProtectedRoute>}>
              <Route path="dashboard" element={<InstitutionDashboard />} />
              <Route path="search" element={<InstitutionSearch />} />
              <Route path="enquiries" element={<InstitutionEnquiries />} />
              <Route path="profile" element={<InstitutionProfile />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
