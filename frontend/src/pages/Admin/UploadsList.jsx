import React, { useState } from 'react';
import api from '../../api/api';

export default function UploadsList(){
  const [uploadId, setUploadId] = useState('');
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState('');

  const load = async () => {
    if (!uploadId) return setMsg('Enter uploadId');
    try {
      const res = await api.assignmentsByUpload(uploadId);
      setItems(res.data);
      setMsg('');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Failed to load');
      setItems([]);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">View Assignments By Upload</h2>
      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="flex gap-2">
          <input value={uploadId} onChange={(e)=>setUploadId(e.target.value)} placeholder="Upload ID" className="border p-2 rounded flex-1"/>
          <button onClick={load} className="bg-indigo-600 text-white px-3 rounded">Load</button>
        </div>
        {msg && <div className="text-red-600 mt-2">{msg}</div>}
      </div>

      <div>
        {items.map(it => (
          <div key={it._id} className="bg-white p-4 rounded shadow mb-2">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{it.firstName}</div>
                <div className="text-sm text-slate-500">{it.phone} — {it.notes}</div>
              </div>
              <div className="text-sm text-slate-400">{new Date(it.createdAt).toLocaleString()}</div>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="text-slate-500">No items loaded</div>}
      </div>
    </div>
  );
}
