import React, { useEffect, useState } from 'react';
import api from '../../api/api';
import AgentForm from './AgentForm';

export default function AgentsList(){
  const [agents, setAgents] = useState([]);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    try {
      const res = await api.listAgents();
      setAgents(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load agents');
    }
  };

  useEffect(()=>{ load(); }, []);

  const remove = async (id) => {
    if (!confirm('Delete agent?')) return;
    try {
      await api.deleteAgent(id);
      setAgents(agents.filter(a => a._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Agents</h2>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="bg-indigo-600 text-white px-3 py-1 rounded">Add Agent</button>
      </div>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      {showForm && <AgentForm onSaved={() => { setShowForm(false); load(); }} agent={editing} onCancel={() => setShowForm(false)} />}
      <div className="bg-white shadow rounded">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {agents.map(a => (
              <tr key={a._id} className="border-t">
                <td className="p-3">{a.name}</td>
                <td className="p-3">{a.email}</td>
                <td className="p-3">{a.phone}</td>
                <td className="p-3">
                  <button onClick={() => { setEditing(a); setShowForm(true); }} className="text-indigo-600 mr-3">Edit</button>
                  <button onClick={() => remove(a._id)} className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
            {agents.length === 0 && <tr><td colSpan="4" className="p-4 text-slate-500">No agents</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
