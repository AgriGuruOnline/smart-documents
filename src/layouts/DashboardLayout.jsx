import React from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';

const DashboardLayout = ({ children, activeTab, onTabChange }) => {
    return (
        <div className="flex min-h-screen bg-white">
            <Sidebar activeTab={activeTab} onTabChange={onTabChange} />
            <div className="flex-1 flex flex-col min-w-0">
                <TopNav />
                {/* Main Content */}
                <main className="flex-1 p-6 md:p-8 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
