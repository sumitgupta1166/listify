import React, { useEffect, useState } from 'react';
import api from '../../api/api';
import { useAuth } from '../../contexts/AuthContext';

export default function AgentDashboard(){
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.myAssignments(1, 100);
      setItems(res.data.data || []);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">My Assignments</h2>
      <div className="grid grid-cols-1 gap-3">
        {loading && <div>Loading...</div>}
        {!loading && items.length === 0 && <div className="text-slate-500">No assignments yet</div>}
        {items.map(it => (
          <div key={it._id} className="bg-white p-4 rounded shadow flex justify-between">
            <div>
              <div className="font-semibold">{it.firstName}</div>
              <div className="text-sm text-slate-500">{it.phone}</div>
              <div className="text-sm text-slate-500">{it.notes}</div>
              <div className="text-xs text-slate-400 mt-1">Upload: {it.upload?.originalName ?? it.upload}</div>
            </div>
            <div className="text-sm text-slate-400">{new Date(it.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
