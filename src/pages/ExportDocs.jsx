import React from 'react';
import { Plus, ChevronDown, ChevronRight, Upload, Download } from 'lucide-react';
import { Button } from '../components/ui/Button';
import FloatingChat from '../components/ui/FloatingChat';
import MasterFileForm from '../components/organisms/MasterFileForm';
import { useExportDocs } from '../features/export-docs/hooks/useExportDocs';

// Components
import EmptyState from '../features/export-docs/components/EmptyState';
import RecentSetsGrid from '../features/export-docs/components/RecentSetsGrid';
import DocumentTable from '../features/export-docs/components/DocumentTable';
import AddDocModal from '../features/export-docs/components/AddDocModal';

const ExportDocs = () => {
    const {
        isAddModalOpen, setIsAddModalOpen,
        modalStep, setModalStep,
        selectedDocs,
        reference, setReference,
        allSets,
        activeSet, setActiveSet,
        isMasterFileOpen, setIsMasterFileOpen,
        toggleDocument,
        handleAddDocs,
        handleContinue,
        handleBack,
        handleCloseModal
    } = useExportDocs();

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
                    <EmptyState onNewSet={() => setIsAddModalOpen(true)} />
                ) : (
                    <RecentSetsGrid
                        allSets={allSets}
                        onSetActiveSet={setActiveSet}
                        onNewSet={() => setIsAddModalOpen(true)}
                    />
                )
            ) : (
                /* Document List View */
                <DocumentTable
                    activeSet={activeSet}
                    onOpenMasterFile={() => setIsMasterFileOpen(true)}
                />
            )}

            {/* Floating Chat */}
            <FloatingChat />

            {/* Modal for Selecting Documents & Adding Reference */}
            <AddDocModal
                isOpen={isAddModalOpen}
                onClose={handleCloseModal}
                modalStep={modalStep}
                onBack={handleBack}
                selectedDocs={selectedDocs}
                toggleDocument={toggleDocument}
                handleAddDocs={handleAddDocs}
                reference={reference}
                setReference={setReference}
                handleContinue={handleContinue}
            />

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
