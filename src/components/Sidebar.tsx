import React from 'react'
import type { Region } from '../types/region';

interface sidebarProps {
    provinces: Region[];
    regencies: Region[];
    districts: Region[];
    selectedIds: { pId : string | null; rId : string | null; dId : string | null };
    onUpdate: (key: string, value: string) => void;
    onReset: () => void;

}

export default function Sidebar({provinces, regencies, districts, selectedIds, onUpdate, onReset} : sidebarProps) {
  return (
  <aside className="w-80 bg-white border-r border-slate-200 p-8 flex flex-col gap-8 shadow-sm h-screen sticky top-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">🌐</div>
        <h1 className="font-bold text-slate-800 text-lg">Frontend Assessment</h1>
      </div>

      <div className="flex-1 space-y-8">
        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Filter Wilayah</p>
        
        {/* PROVINSI */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-500 uppercase">Provinsi</label>
          <select 
            name="province"
            value={selectedIds.pId || ""}
            onChange={(e) => onUpdate("province", e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-950 rounded-xl outline-none focus:ring-2 ring-blue-500/20"
          >
            <option value="">Pilih Provinsi</option>
            {provinces.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>

        {/* KOTA  */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-500 uppercase">Kota/Kabupaten</label>
          <select 
            name="regency"
            disabled={!selectedIds.pId}
            value={selectedIds.rId || ""}
            onChange={(e) => onUpdate("regency", e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-950 rounded-xl disabled:opacity-40 outline-none"
          >
            <option value="">Pilih Kota/Kabupaten</option>
            {regencies.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </div>

        {/* KECAMATAN */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-500 uppercase">Kecamatan</label>
          <select 
            name="district"
            disabled={!selectedIds.rId}
            value={selectedIds.dId || ""}
            onChange={(e) => onUpdate("district", e.target.value)}
            className="w-full p-3 bg-slate-50 border border-slate-950 rounded-xl disabled:opacity-40 outline-none"
          >
            <option value="">Pilih Kecamatan</option>
            {districts.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
      </div>

      <button onClick={onReset} className="w-full py-4 border-2 border-blue-600 text-blue-600 font-bold rounded-xl hover:bg-blue-50">
        RESET
      </button>
    </aside>
  )
}
