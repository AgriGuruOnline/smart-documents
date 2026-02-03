import React from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { cn } from '../../lib/utils';

export const Select = React.forwardRef(({ placeholder = "Select...", icon: Icon, className, children, ...props }, ref) => {
    return (
        <div className={cn("relative group w-full", className)}>
            <select
                className="w-full h-10 pl-9 pr-10 appearance-none rounded-lg border border-slate-200 bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none text-[14px] text-slate-800 hover:border-slate-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                defaultValue=""
                ref={ref}
                {...props}
            >
                <option value="" disabled>{placeholder}</option>
                {children}
            </select>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                {Icon ? <Icon size={16} /> : <Search size={16} />}
            </div>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <ChevronDown size={14} />
            </div>
        </div>
    );
});

Select.displayName = "Select";
