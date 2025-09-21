import React, { useState, useEffect } from 'react';
import api from '../../api/api';
import FileInput from '../../components/FileInput';
import { useAuth } from '../../contexts/AuthContext';

export default function UploadPage(){
  const [file, setFile] = useState(null);
  const [agentIds, setAgentIds] = useState('');
  const [message, setMessage] = useState('');
  const [uploading, setUploading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return alert('Choose file');
    setUploading(true);
    setMessage('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      if (agentIds.trim()) fd.append('agentIds', JSON.stringify(agentIds.split(',').map(s => s.trim())));
      const res = await api.uploadFile(fd);
      setMessage(res.data?.message || 'Uploaded');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Upload & Distribute</h2>
      <div className="bg-white p-6 rounded shadow">
        <form onSubmit={submit} className="space-y-4">
          <FileInput onFile={(f) => setFile(f)} />
          <input className="w-full border p-2 rounded" placeholder="Agent IDs (comma separated) - optional" value={agentIds} onChange={(e)=>setAgentIds(e.target.value)} />
          <div className="flex items-center gap-3">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded" disabled={uploading}>
              {uploading ? 'Uploading...' : 'Upload & Distribute'}
            </button>
            <a href="/public/sample.csv" target="_blank" className="text-slate-500">Download sample.csv</a>
          </div>
          {message && <div className="text-sm text-slate-700 mt-2">{message}</div>}
        </form>
      </div>
    </div>
  );
}
