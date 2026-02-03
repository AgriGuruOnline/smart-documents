import React from 'react';
import { FileText, Plus } from 'lucide-react';
import { Button } from '../../../components/ui/Button';

const EmptyState = ({ onNewSet }) => {
    return (
        <div className="flex-1 flex flex-col items-center justify-center -mt-10">
            {/* Document Icon Circle */}
            <div className="w-40 h-40 rounded-full bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-50 flex items-center justify-center mb-10 relative">
                <div className="w-20 h-20 bg-primary-100 rounded-xl flex items-center justify-center transform -rotate-3 transition-transform hover:rotate-0 duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-primary-500 rounded-lg flex items-center justify-center shadow-lg shadow-primary-500/30">
                        <FileText size={40} className="text-white" />
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-800 mb-2">
                Export Documents
            </h2>
            <p className="text-slate-500 text-base mb-10 max-w-sm text-center font-medium leading-relaxed">
                Instantly build and organize your export documents
            </p>

            <Button
                className="gap-2 px-8 py-3.5 text-base font-semibold bg-primary-600 hover:bg-primary-700 text-white shadow-xl shadow-primary-500/20 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                onClick={onNewSet}
            >
                <Plus size={20} strokeWidth={2.5} />
                New Document Set
            </Button>
        </div>
    );
};

export default EmptyState;
