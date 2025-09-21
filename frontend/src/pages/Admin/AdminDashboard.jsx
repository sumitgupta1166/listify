import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/admin/agents" className="p-6 rounded-lg bg-white shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">Manage Agents</h3>
          <p className="text-sm text-slate-500 mt-2">Create, update, delete agents</p>
        </Link>

        <Link to="/admin/upload" className="p-6 rounded-lg bg-white shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">Upload & Distribute</h3>
          <p className="text-sm text-slate-500 mt-2">Upload CSV / XLSX and distribute lists to agents</p>
        </Link>

        <Link to="/admin/uploads" className="p-6 rounded-lg bg-white shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">Uploads</h3>
          <p className="text-sm text-slate-500 mt-2">View recent uploads and their distributions</p>
        </Link>
      </div>
    </div>
  );
}
