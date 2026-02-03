import React from 'react';
import { cn } from '../../lib/utils';

export const SectionHeader = ({ icon: Icon, title, number, actions }) => (
    <div className="flex items-center justify-between mb-6 mt-12 pb-4 border-b border-slate-100 relative group/header">
        <div className="absolute -bottom-px left-0 w-24 h-0.5 bg-primary-600 rounded-full" />
        <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-white border border-slate-200 text-primary-600 shadow-sm transition-all group-hover/header:border-primary-100 group-hover/header:bg-primary-50/30">
                {Icon ? <Icon size={20} /> : <span className="text-base font-bold">{number}</span>}
            </div>
            <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">Section 0{number}</span>
                    <div className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="text-[10px] font-bold text-primary-600/70 uppercase tracking-widest pl-1">Configuration</span>
                </div>
                <h3 className="text-[20px] font-black text-slate-900 tracking-tight leading-none uppercase">{title}</h3>
            </div>
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
);
