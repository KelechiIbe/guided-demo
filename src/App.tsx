import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { TourProvider } from './context/TourContext';
import { DataProvider } from './context/DataContext';
import DemoProgressBar from './components/tour/DemoProgressBar';
import CoachMark from './components/tour/CoachMark';
import SpotlightMask from './components/tour/SpotlightMask';
import Layout from './components/layout/Layout';

// Placeholder Pages
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import Integrations from './pages/Integrations';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Invoices from './pages/Invoices';
import Taxes from './pages/Taxes';
import Assistant from './pages/Assistant';
import Settings from './pages/Settings';
import Vendors from './pages/Vendors';
import Support from './pages/Support';

function App() {
  return (
    <BrowserRouter>
      <DataProvider>
        <TourProvider>
          <div className="relative min-h-screen bg-gray-50 text-gray-900 font-sans">
            <DemoProgressBar />
            <SpotlightMask />
            <CoachMark />
            
            <Routes>
              {/* Auth & Onboarding Flow */}
              <Route path="/login" element={<Login />} />
              <Route path="/onboarding" element={<Onboarding />} />

              {/* Main App with Sidebar */}
              <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/integrations" element={<Integrations />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/invoices/*" element={<Invoices />} />
                <Route path="/taxes/*" element={<Taxes />} />
                <Route path="/vendors" element={<Vendors />} />
                <Route path="/assistant" element={<Assistant />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/support" element={<Support />} />
              </Route>

              {/* Default redirect */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </div>
        </TourProvider>
      </DataProvider>
    </BrowserRouter>
  );
}

export default App;
