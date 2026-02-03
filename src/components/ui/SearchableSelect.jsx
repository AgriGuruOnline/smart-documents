import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, X, Check, Plus } from 'lucide-react';
import { cn } from '../../lib/utils';

const LoadingEllipsis = () => (
    <div className="flex gap-1 items-center px-1.5">
        <div className="w-1 h-1 bg-primary-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-1 h-1 bg-primary-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-1 h-1 bg-primary-400 rounded-full animate-bounce"></div>
    </div>
);

const SearchableSelect = ({
    options = [],
    value,
    onChange,
    onCreate,
    canCreate = false,
    placeholder = "Select...",
    isLoading = false,
    icon: Icon,
    className
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const containerRef = useRef(null);
    const inputRef = useRef(null);

    const filteredOptions = options.filter(option =>
        (option.label || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (option.value || "").toLowerCase().includes(searchQuery.toLowerCase())
    );

    const selectedOption = options.find(opt => opt.value === value);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (option) => {
        onChange(option.value);
        setIsOpen(false);
        setSearchQuery("");
    };

    const handleCreate = () => {
        if (onCreate) {
            onCreate(searchQuery);
            setIsOpen(false);
            setSearchQuery("");
        }
    };

    return (
        <div className={cn("relative w-full", className)} ref={containerRef}>
            <div
                className={cn(
                    "flex items-center w-full h-10 rounded-lg border border-slate-200 bg-white px-3 cursor-pointer transition-all",
                    isOpen ? "border-primary-500 ring-4 ring-primary-500/5 shadow-sm" : "hover:border-slate-300 shadow-sm",
                    isLoading && "opacity-80"
                )}
                onClick={() => {
                    setIsOpen(!isOpen);
                    if (!isOpen) setTimeout(() => inputRef.current?.focus(), 10);
                }}
            >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div className="text-slate-400 flex-shrink-0">
                        {Icon ? <Icon size={16} /> : <Search size={16} />}
                    </div>
                    {isOpen ? (
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Search..."
                            className="w-full bg-transparent outline-none text-[14px] text-slate-800 placeholder:text-slate-400 font-medium"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                        />
                    ) : (
                        <span className={cn(
                            "text-[14px] truncate",
                            selectedOption ? "text-slate-800 font-semibold" : "text-slate-400 font-medium"
                        )}>
                            {selectedOption ? selectedOption.label : placeholder}
                        </span>
                    )}
                </div>

                <div className="flex items-center ml-2 border-l border-slate-100 pl-2">
                    {isLoading ? (
                        <LoadingEllipsis />
                    ) : (
                        <ChevronDown size={14} className={cn("text-slate-400 transition-transform duration-200", isOpen && "rotate-180")} />
                    )}
                </div>
            </div>

            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-100 rounded-xl shadow-xl z-[100] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    <div className="max-h-60 overflow-y-auto custom-scrollbar py-1">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => (
                                <div
                                    key={option.value}
                                    className={cn(
                                        "flex items-center justify-between px-3 py-2.5 text-[13px] cursor-pointer transition-colors",
                                        value === option.value ? "bg-primary-50 text-primary-700" : "text-slate-600 hover:bg-slate-50"
                                    )}
                                    onClick={() => handleSelect(option)}
                                >
                                    <span className={cn(value === option.value ? "font-bold" : "font-medium")}>
                                        {option.label}
                                    </span>
                                    {value === option.value && <Check size={14} className="text-primary-600" />}
                                </div>
                            ))
                        ) : (
                            !canCreate && (
                                <div className="px-3 py-4 text-center">
                                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">No results found</p>
                                </div>
                            )
                        )}

                        {canCreate && searchQuery.trim() !== "" && (
                            <div className="px-1 pb-1 mt-1 border-t border-slate-50">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleCreate();
                                    }}
                                    className="w-full flex items-center gap-2.5 px-3 py-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                                >
                                    <div className="flex-shrink-0 w-5 h-5 rounded bg-white border border-slate-200 flex items-center justify-center text-slate-400">
                                        <Plus size={14} />
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-[13px] font-bold text-slate-700 truncate line-clamp-1">Create {searchQuery}...</span>
                                    </div>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchableSelect;
