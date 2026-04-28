import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import CitizenHome from './pages/CitizenHome';
import ReportPothole from './pages/ReportPothole';
import Processing from './pages/Processing';
import Confirmation from './pages/Confirmation';
import MyReports from './pages/MyReports';
import MunicipalDashboard from './pages/MunicipalDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />
        
        {/* Citizen Flow */}
        <Route path="/inicio" element={<ProtectedRoute requiredRole="vecino"><CitizenHome /></ProtectedRoute>} />
        <Route path="/reportar-baches" element={<ProtectedRoute requiredRole="vecino"><ReportPothole /></ProtectedRoute>} />
        <Route path="/procesando" element={<ProtectedRoute requiredRole="vecino"><Processing /></ProtectedRoute>} />
        <Route path="/confirmacion" element={<ProtectedRoute requiredRole="vecino"><Confirmation /></ProtectedRoute>} />
        <Route path="/mis-reportes" element={<ProtectedRoute requiredRole="vecino"><MyReports /></ProtectedRoute>} />
        
        {/* Municipal Flow */}
        <Route path="/municipal" element={<ProtectedRoute requiredRole="municipal"><MunicipalDashboard /></ProtectedRoute>} />
        
        {/* Redirects */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
