import React from "react";

interface MainContentProps {
    levels: { label: string; name: string | undefined }[];
}

export const MainContent = ({ levels }: MainContentProps) => (
 <main className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-slate-50" >
    {levels[0].name ? (
        <div className="space-y-12">
            {levels.map((lvl, i) => lvl.name && (
                <div key={i} className="flex flex-col items-center gap-6">
                    {i > 0 && <div className="text-slate-300 text-2xl">↓</div>}
                    <div>
                        <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em] mb-3">{lvl.label}</p>
                        <h2 className="text-7xl font-black text-slate-800 tracking-tighter uppercase">{lvl.name}</h2>
                    </div>
                    </div>
            ))}
        </div>
    ) : (
        <p className="text-slate-300 italic">Silahkan piih wilayah pada filter.</p>
    )}
 </main>  
);