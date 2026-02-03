import React from 'react';
import { cn } from '../../lib/utils';
import { LayoutDashboard, FileText, Settings, Users, Box, CreditCard, MessageSquare, HelpCircle, User, ChevronRight } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, active, hasSubmenu }) => {
    return (
        <div
            className={cn(
                "flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 group",
                active
                    ? "bg-primary-600 text-white shadow-md shadow-primary-900/20"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
            )}
        >
            <div className="flex items-center gap-3">
                <Icon size={18} className={cn(active ? "text-white" : "text-slate-500 group-hover:text-white transition-colors")} />
                <span className="text-sm font-medium">{label}</span>
            </div>
            {hasSubmenu && (
                <ChevronRight size={14} className="text-slate-600 group-hover:text-slate-400" />
            )}
        </div>
    );
};

const Sidebar = ({ activeTab, onTabChange }) => {
    return (
        <div className="w-64 h-screen bg-slate-900 flex flex-col border-r border-slate-800 flex-shrink-0 sticky top-0">
            {/* Brand */}
            <div className="p-4 border-b border-slate-800 mb-2">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-primary-900/40">
                        HC
                    </div>
                    <div>
                        <h1 className="text-white font-semibold text-sm leading-tight">Harshit Chavda</h1>
                        <p className="text-xs text-slate-500">Document Management</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
                <div onClick={() => onTabChange('dashboard')}>
                    <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'dashboard'} />
                </div>
                <div onClick={() => onTabChange('export')}>
                    <SidebarItem icon={FileText} label="Export Documents" active={activeTab === 'export'} />
                </div>
            </nav>
        </div>
    );
};

export default Sidebar;
