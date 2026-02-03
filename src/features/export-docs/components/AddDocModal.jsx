import React from 'react';
import { Plus, Info } from 'lucide-react';
import { Modal } from '../../../components/ui/Modal';
import { Tooltip } from '../../../components/ui/Tooltip';
import { Button } from '../../../components/ui/Button';
import documentsData from '../../../data/documents.json';

const AddDocModal = ({
    isOpen,
    onClose,
    modalStep,
    onBack,
    selectedDocs,
    toggleDocument,
    handleAddDocs,
    reference,
    setReference,
    handleContinue
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            onBack={modalStep === 'reference' ? onBack : null}
            title={modalStep === 'selection' ? "Select document set" : "Add a reference"}
            className="max-w-md"
        >
            {modalStep === 'selection' ? (
                <div className="flex flex-col">
                    <div className="space-y-6">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] mb-4">
                                ALL
                            </span>
                            <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                                {documentsData.map((doc) => (
                                    <div key={doc.id} className="flex items-center gap-4 group transition-all">
                                        <label
                                            className="flex items-center gap-4 cursor-pointer"
                                        >
                                            <div className="relative flex items-center justify-center">
                                                <input
                                                    type="checkbox"
                                                    className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-slate-300 transition-all checked:border-primary-500 checked:bg-primary-500 hover:border-primary-400 focus:outline-none"
                                                    checked={selectedDocs.includes(doc.id)}
                                                    onChange={() => toggleDocument(doc.id)}
                                                />
                                                <svg
                                                    className="absolute h-3.5 w-3.5 pointer-events-none stroke-white fill-none opacity-0 peer-checked:opacity-100 transition-opacity top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth="4"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <polyline points="20 6 9 17 4 12"></polyline>
                                                </svg>
                                            </div>
                                            <span className={`text-[15px] font-semibold transition-colors duration-200 ${selectedDocs.includes(doc.id)
                                                ? 'text-[#1e3a8a]'
                                                : 'text-[#334155] group-hover:text-[#1e3a8a]'
                                                }`}>
                                                {doc.name}
                                            </span>
                                        </label>

                                        {doc.description && (
                                            <Tooltip content={doc.description}>
                                                <Info
                                                    size={18}
                                                    className="text-slate-400 hover:text-primary-500 cursor-help transition-colors"
                                                />
                                            </Tooltip>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
                        <button className="text-[14px] font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                            Request new template
                        </button>
                        <Button
                            onClick={handleAddDocs}
                            className={`px-6 py-2.5 rounded-lg text-[14px] font-semibold transition-all flex items-center gap-2 ${selectedDocs.length > 0
                                ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-500/25'
                                : 'bg-slate-100 text-slate-400 opacity-60 cursor-not-allowed'
                                }`}
                        >
                            <Plus size={16} />
                            Add {selectedDocs.length} docs
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col">
                    <div className="space-y-1.5 mb-8">
                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
                            Reference <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={reference}
                            onChange={(e) => setReference(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all outline-none text-slate-800 placeholder:text-slate-400"
                            placeholder="Enter reference number"
                            autoFocus
                        />
                    </div>

                    <Button
                        onClick={handleContinue}
                        disabled={!reference.trim()}
                        className={`w-full h-14 rounded-xl text-base font-bold transition-all ${reference.trim()
                            ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-500/20'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            }`}
                    >
                        Continue
                    </Button>
                </div>
            )}
        </Modal>
    );
};

export default AddDocModal;
