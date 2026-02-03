import React, { useState } from 'react';
import { Plus, FileText, Search, Info, Upload, Download, ChevronDown, MoreHorizontal, ChevronRight, ArrowUpDown, FileSpreadsheet } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Tooltip } from '../components/ui/Tooltip';
import FloatingChat from '../components/ui/FloatingChat';
import documentsData from '../data/documents.json';
import initialUserSets from '../data/user_sets.json';
import { useEffect } from 'react';
import MasterFileForm from '../components/organisms/MasterFileForm';

const ExportDocs = () => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [modalStep, setModalStep] = useState('selection'); // 'selection' or 'reference'
    const [selectedDocs, setSelectedDocs] = useState([]);
    const [reference, setReference] = useState('');
    const [allSets, setAllSets] = useState(() => {
        const saved = localStorage.getItem('user_sets');
        return saved ? JSON.parse(saved) : initialUserSets;
    });
    const [activeSet, setActiveSet] = useState(null);
    const [isMasterFileOpen, setIsMasterFileOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('user_sets', JSON.stringify(allSets));
    }, [allSets]);

    const toggleDocument = (id) => {
        setSelectedDocs(prev =>
            prev.includes(id)
                ? prev.filter(docId => docId !== id)
                : [...prev, id]
        );
    };

    const handleAddDocs = () => {
        if (selectedDocs.length > 0) {
            setModalStep('reference');
        }
    };

    const handleContinue = () => {
        const currentDate = new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });

        const newSet = {
            reference: reference,
            date: currentDate,
            docs: [
                { id: 'master', name: 'Master File', date: currentDate, type: 'master' },
                ...selectedDocs.map(docId => {
                    const docInfo = documentsData.find(d => d.id === docId);
                    return {
                        id: docId,
                        name: `${reference} ${docInfo?.name || 'Document'}`,
                        date: currentDate,
                        type: 'doc'
                    };
                })
            ]
        };

        const newSetWithId = { ...newSet, id: Date.now().toString() };
        setAllSets(prev => [newSetWithId, ...prev]);
        setActiveSet(newSetWithId);
        setIsAddModalOpen(false);
        // Reset modal state
        setTimeout(() => {
            setModalStep('selection');
            setReference('');
            setSelectedDocs([]);
        }, 300);
    };

    const handleBack = () => {
        setModalStep('selection');
    };

    const handleCloseModal = () => {
        setIsAddModalOpen(false);
        // Reset state for next time
        setTimeout(() => {
            setModalStep('selection');
            setReference('');
        }, 300);
    };

    return (
        <div className="flex flex-col min-h-[calc(100vh-120px)]">
            {/* Title / Breadcrumb Section */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3 text-sm font-medium">
                    <button
                        onClick={() => setActiveSet(null)}
                        className={`transition-colors ${activeSet ? 'text-slate-400 hover:text-slate-600' : 'text-slate-800 font-bold text-xl'}`}
                    >
                        Export Docs
                    </button>
                    {activeSet && (
                        <>
                            <ChevronRight size={16} className="text-slate-300" />
                            <span className="text-slate-800 font-bold text-xl">
                                {activeSet.reference}
                            </span>
                        </>
                    )}
                </div>

                {activeSet && (
                    <div className="flex items-center gap-3">
                        <Button variant="outline" className="gap-2 border-slate-200 text-slate-700 h-10 px-4 rounded-lg font-semibold">
                            <Upload size={18} />
                            Upload files
                        </Button>
                        <Button
                            className="gap-2 bg-primary-600 hover:bg-primary-700 text-white shadow-sm h-10 px-4 rounded-lg font-semibold"
                            onClick={() => {
                                setModalStep('selection');
                                setIsAddModalOpen(true);
                            }}
                        >
                            <Plus size={18} />
                            Add documents
                        </Button>
                        <Button variant="outline" className="gap-2 border-slate-200 text-slate-700 h-10 px-4 rounded-lg font-semibold">
                            <Download size={18} />
                            Download set
                        </Button>
                        <Button variant="outline" className="gap-2 border-slate-200 text-slate-700 h-10 px-3 rounded-lg font-semibold">
                            More
                            <ChevronDown size={18} />
                        </Button>
                    </div>
                )}
            </div>

            {/* Horizontal Divider */}
            <div className="border-b border-slate-100 -mx-8 mb-8" />

            {!activeSet ? (
                /* Sets List or Empty State */
                allSets.length === 0 ? (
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
                            onClick={() => setIsAddModalOpen(true)}
                        >
                            <Plus size={20} strokeWidth={2.5} />
                            New Document Set
                        </Button>
                    </div>
                ) : (
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-bold text-slate-700">Recent Document Sets</h2>
                            <Button
                                variant="outline"
                                className="gap-2 border-slate-200 text-slate-600 hover:text-primary-600"
                                onClick={() => setIsAddModalOpen(true)}
                            >
                                <Plus size={18} />
                                New Set
                            </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {allSets.map((set) => (
                                <div
                                    key={set.id}
                                    onClick={() => setActiveSet(set)}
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
                )
            ) : (
                /* Document List View */
                <div className="flex-1">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-100">
                                <th className="text-left py-4 px-4 w-12">
                                    <div className="relative flex items-center justify-center">
                                        <input
                                            type="checkbox"
                                            className="h-5 w-5 cursor-pointer appearance-none rounded border border-slate-300 transition-all checked:border-primary-500 checked:bg-primary-500 hover:border-primary-400 focus:outline-none"
                                        />
                                    </div>
                                </th>
                                <th className="text-left py-4 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                                    <button className="flex items-center gap-1.5 hover:text-slate-800 transition-colors group">
                                        Document
                                        <ArrowUpDown size={14} className="text-slate-300 group-hover:text-slate-500" />
                                    </button>
                                </th>
                                <th className="text-left py-4 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-40">
                                    Date
                                </th>
                                <th className="w-12"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {activeSet.docs.map((doc, index) => (
                                <tr key={index} className="group hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-4">
                                        <div className="relative flex items-center justify-center">
                                            <input
                                                type="checkbox"
                                                className="h-5 w-5 cursor-pointer appearance-none rounded border border-slate-300 transition-all checked:border-primary-500 checked:bg-primary-500 hover:border-primary-400 focus:outline-none"
                                            />
                                        </div>
                                    </td>
                                    <td className="py-4 px-4">
                                        <div
                                            className={`flex items-center gap-4 ${doc.type === 'master' ? 'cursor-pointer group/item' : ''}`}
                                            onClick={() => doc.type === 'master' && setIsMasterFileOpen(true)}
                                        >
                                            <div className={`p-2 rounded-lg transition-colors ${doc.type === 'master'
                                                ? 'bg-primary-50 group-hover/item:bg-primary-100'
                                                : 'bg-indigo-50'
                                                }`}>
                                                {doc.type === 'master' ? (
                                                    <FileText size={20} className="text-primary-600 fill-primary-600" />
                                                ) : (
                                                    <div className="relative">
                                                        <FileSpreadsheet size={20} className="text-indigo-600" />
                                                        <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-indigo-100 rounded-full border-2 border-white" />
                                                    </div>
                                                )}
                                            </div>
                                            <span className={`text-[15px] font-semibold text-slate-700 transition-colors ${doc.type === 'master' ? 'group-hover/item:text-primary-600' : ''}`}>
                                                {doc.name}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-4 text-[14px] font-medium text-slate-500">
                                        {doc.date}
                                    </td>
                                    <td className="py-4 px-4 text-right">
                                        <button className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Floating Chat */}
            <FloatingChat />

            {/* Modal for Selecting Documents & Adding Reference */}
            <Modal
                isOpen={isAddModalOpen}
                onClose={handleCloseModal}
                onBack={modalStep === 'reference' ? handleBack : null}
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
            {/* Master File Form */}
            {isMasterFileOpen && (
                <MasterFileForm
                    onClose={() => setIsMasterFileOpen(false)}
                    shipmentReference={activeSet?.reference}
                    documents={activeSet?.docs}
                />
            )}
        </div>
    );
};

export default ExportDocs;
