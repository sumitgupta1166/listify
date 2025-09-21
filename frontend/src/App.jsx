import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// pages
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AgentsList from './pages/Admin/AgentsList';
import UploadPage from './pages/Admin/UploadPage';
import UploadsList from './pages/Admin/UploadsList';
import AgentDashboard from './pages/Agent/AgentDashboard';

export default function App(){
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin */}
        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/agents" element={<ProtectedRoute role="admin"><AgentsList /></ProtectedRoute>} />
        <Route path="/admin/upload" element={<ProtectedRoute role="admin"><UploadPage /></ProtectedRoute>} />
        <Route path="/admin/uploads" element={<ProtectedRoute role="admin"><UploadsList /></ProtectedRoute>} />

        {/* Agent */}
        <Route path="/agent" element={<ProtectedRoute role="agent"><AgentDashboard /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function Landing(){
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Welcome to Listify</h1>
      <p className="text-slate-600">Manage agents, upload CSV/XLSX files and distribute lists easily.</p>
    </div>
  );
}
