import React from 'react';

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
                <p className="text-slate-500">Welcome to your smart document management system.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Total Documents', value: '128', color: 'bg-blue-500' },
                    { label: 'Pending Approval', value: '12', color: 'bg-amber-500' },
                    { label: 'Completed', value: '116', color: 'bg-emerald-500' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
                        <p className="text-3xl font-bold text-slate-900 mt-2">{stat.value}</p>
                        <div className={`h-1 w-12 rounded-full mt-4 ${stat.color}`} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
