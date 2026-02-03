import React from 'react';
import { Plus, FileText } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

const RecentSetsGrid = ({ allSets, onSetActiveSet, onNewSet }) => {
    return (
        <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-700">Recent Document Sets</h2>
                <Button
                    variant="outline"
                    className="gap-2 border-slate-200 text-slate-600 hover:text-primary-600"
                    onClick={onNewSet}
                >
                    <Plus size={18} />
                    New Set
                </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allSets.map((set) => (
                    <div
                        key={set.id}
                        onClick={() => onSetActiveSet(set)}
                        className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-primary-200 transition-all cursor-pointer relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary-50/50 rounded-full -mr-12 -mt-12 group-hover:bg-primary-100/50 transition-colors" />
                        <div className="relative z-10">
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 bg-primary-50 rounded-xl text-primary-600 group-hover:scale-110 transition-transform">
                                    <FileText size={24} />
                                </div>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                    {set.docs.length} Documents
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-primary-600 transition-colors">
                                {set.reference}
                            </h3>
                            <p className="text-sm text-slate-500 font-medium">
                                Created on {set.date}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentSetsGrid;
