import React from 'react';
import { cn } from '../../lib/utils';

export const FormField = ({ label, required, children, className = "", extra }) => (
    <div className={cn("flex flex-col gap-1.5", className)}>
        <div className="flex items-center justify-between min-h-[18px] mb-0.5 px-0.5">
            <label className="text-[11px] uppercase tracking-[0.1em] font-black text-slate-500 flex items-center gap-1">
                {label} {required && <span className="text-rose-500">*</span>}
            </label>
            {extra}
        </div>
        <div className="relative group">
            {children}
        </div>
    </div>
);
