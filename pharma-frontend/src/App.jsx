import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MedicinesManagement from './pages/MedicinesManagement';
import Sales from './pages/Sales';

// Layout
import Sidebar from './components/Sidebar';

// Setting up context or simple state for auth would go here
// For now, we simulate an authenticated layout
const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        {children}
      </div>
    </div>
  );
};

const App = () => {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/medicines" element={<Layout><MedicinesManagement /></Layout>} />
        <Route path="/sales" element={<Layout><Sales /></Layout>} />
        
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
