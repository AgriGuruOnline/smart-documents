import React, { useState, useRef, useEffect } from 'react';
import { Search, HelpCircle, User, LogOut, Settings } from 'lucide-react';
import avatarImg from '../../assets/images/avatar.png';

const TopNav = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-200 sticky top-0 z-50 w-full">
            {/* Search Bar */}
            <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                    type="text"
                    placeholder="Search document sets"
                    className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary-500/20 outline-none placeholder:text-slate-400 transition-all"
                />
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
                <button className="text-slate-500 hover:text-slate-700 transition-colors p-1.5 hover:bg-slate-50 rounded-lg">
                    <HelpCircle size={20} />
                </button>

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 transition-all duration-200"
                    >
                        <div className="w-9 h-9 rounded-full border-2 border-primary-100 overflow-hidden shadow-sm">
                            <img
                                src={avatarImg}
                                alt="User Avatar"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </button>

                    {/* Dropdown Menu */}
                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 animate-in fade-in zoom-in-95 duration-200 z-[100]">
                            {/* User Info Section */}
                            <div className="px-4 py-4 border-b border-slate-50 mb-1">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full border-2 border-primary-50 p-0.5 overflow-hidden">
                                        <img src={avatarImg} alt="User" className="w-full h-full rounded-full object-cover" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-slate-800">Harshit Sharma</span>
                                        <span className="text-[12px] text-slate-500 font-medium">harshit@example.com</span>
                                    </div>
                                </div>
                            </div>

                            {/* Menu Links */}
                            <div className="px-2 space-y-0.5">
                                <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-slate-600 hover:text-primary-600 hover:bg-primary-50/50 rounded-xl transition-all group">
                                    <User size={18} className="text-slate-400 group-hover:text-primary-500" />
                                    My Profile
                                </button>
                                <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-slate-600 hover:text-primary-600 hover:bg-primary-50/50 rounded-xl transition-all group">
                                    <Settings size={18} className="text-slate-400 group-hover:text-primary-500" />
                                    Settings
                                </button>
                            </div>

                            <div className="mt-1 pt-1 border-t border-slate-50 px-2 uppercase text-[10px] font-bold text-slate-400 tracking-wider mb-1 pl-5">
                                Account
                            </div>

                            <div className="px-2 pb-1">
                                <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all group">
                                    <LogOut size={18} className="text-red-400 group-hover:text-red-500" />
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default TopNav;
