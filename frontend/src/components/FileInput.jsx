import React from 'react';

export default function FileInput({ onFile }) {
  return (
    <label className="block">
      <input
        type="file"
        accept=".csv, .xls, .xlsx"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) onFile(e.target.files[0]);
        }}
        className="hidden"
        id="fileInput"
      />
      <div
        onClick={() => document.getElementById('fileInput').click()}
        className="cursor-pointer border-2 border-dashed border-slate-300 p-6 text-center rounded-md hover:border-indigo-400"
      >
        <p className="text-slate-600">Click to choose CSV / XLS / XLSX file or drag here</p>
      </div>
    </label>
  );
}
