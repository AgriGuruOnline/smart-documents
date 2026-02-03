import React from 'react';
import { cn } from '../../lib/utils';

export const Input = React.forwardRef(({ className, type, ...props }, ref) => {
    return (
        <input
            type={type}
            className={cn(
                "w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none text-[14px] text-slate-800 placeholder:text-slate-400 hover:border-slate-300 disabled:opacity-50 disabled:cursor-not-allowed",
                className
            )}
            ref={ref}
            {...props}
        />
    );
});

Input.displayName = "Input";
