import { X, ArrowLeft } from 'lucide-react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/utils';

const Modal = ({ isOpen, onClose, onBack, title, children, className }) => {
    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 duration-300 ease-out animate-in fade-in">
            <div
                className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className={cn(
                "relative w-full max-w-lg transform rounded-2xl bg-white p-6 text-left shadow-2xl transition-all duration-300 ease-out animate-in zoom-in-95 slide-in-from-bottom-2",
                className
            )}>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                        {onBack && (
                            <button
                                onClick={onBack}
                                className="rounded-full p-1 opacity-70 hover:bg-slate-100 hover:opacity-100 transition-all -ml-1"
                            >
                                <ArrowLeft className="h-5 w-5 text-slate-500" />
                                <span className="sr-only">Back</span>
                            </button>
                        )}
                        <h3 className="text-xl font-bold leading-6 text-slate-800">
                            {title}
                        </h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-full p-1 opacity-70 hover:bg-slate-100 hover:opacity-100 transition-all"
                    >
                        <X className="h-5 w-5 text-slate-500" />
                        <span className="sr-only">Close</span>
                    </button>
                </div>

                {children}
            </div>
        </div>,
        document.body
    );
};

export { Modal };
