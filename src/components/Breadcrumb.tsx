import React from 'react'

export const Breadcrumb = ({ path }: { path: string[] }) => (
  <header className="p-6 bg-white border-b border-slate-200 shadow-sm">
    <nav className="breadcrumb text-sm font-semibold text-blue-500 flex gap-2">
      <span className="text-slate-400">Indonesia</span>
      {path.map((item, index) => (
        <span key={index} className="flex gap-2">
          <span className="text-slate-300">/</span> {item}
        </span>
      ))}
    </nav>
  </header>
);