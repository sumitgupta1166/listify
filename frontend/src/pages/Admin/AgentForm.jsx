import React, { useState, useEffect } from 'react';
import api from '../../api/api';

export default function AgentForm({ agent, onSaved, onCancel }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [err, setErr] = useState('');

  useEffect(() => {
    if (agent) setForm({ name: agent.name || '', email: agent.email || '', phone: agent.phone || '', password: '' });
  }, [agent]);

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      if (agent) {
        // update
        await api.updateAgent(agent._id, form);
      } else {
        await api.createAgent(form);
      }
      onSaved();
    } catch (error) {
      setErr(error.response?.data?.message || 'Failed');
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-4">
      <h3 className="text-lg font-semibold mb-2">{agent ? 'Edit Agent' : 'New Agent'}</h3>
      {err && <div className="text-red-600">{err}</div>}
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input className="border p-2 rounded" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})}/>
        <input className="border p-2 rounded" placeholder="Email" value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})}/>
        <input className="border p-2 rounded" placeholder="Phone" value={form.phone} onChange={(e)=>setForm({...form, phone: e.target.value})}/>
        <input className="border p-2 rounded" placeholder="Password" type="password" value={form.password} onChange={(e)=>setForm({...form, password: e.target.value})}/>
        <div className="col-span-full flex justify-end space-x-2 mt-2">
          <button type="button" onClick={onCancel} className="px-4 py-1 border rounded">Cancel</button>
          <button type="submit" className="px-4 py-1 bg-indigo-600 text-white rounded">Save</button>
        </div>
      </form>
    </div>
  );
}
