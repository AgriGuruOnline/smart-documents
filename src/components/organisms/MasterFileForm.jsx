import React from 'react';
import {
    X,
    Save,
    Check,
    FileText,
    HelpCircle,
    Plus,
    Upload,
    ChevronDown,
    FileSpreadsheet
} from 'lucide-react';

import { Button } from '../ui/Button';
import CreateContactModal from './CreateContactModal';
import { useMasterFileForm } from '../../features/master-file/hooks/useMasterFileForm';

// Components
import ShipmentInfoSection from '../../features/master-file/components/ShipmentInfoSection';
import PartiesSection from '../../features/master-file/components/PartiesSection';
import LogisticsDetailsSection from '../../features/master-file/components/LogisticsDetailsSection';
import ProductTable from '../../features/master-file/components/ProductTable';
import FinancialsSection from '../../features/master-file/components/FinancialsSection';

const MasterFileForm = ({ onClose, shipmentReference, documents = [] }) => {
    const {
        activeSection, setActiveSection,
        freightType, setFreightType,
        dropdownLoading,
        activeProductMenu, setActiveProductMenu,
        createModalState, setCreateModalState,
        formData, setFormData,
        options,
        activeCurrency,
        totals,
        products,
        additionalCharges,
        handleFieldChange,
        updateProduct, addProduct, removeProduct,
        updateCharge, addCharge, removeCharge,
        handleCreateContact, handleModalSubmit
    } = useMasterFileForm(shipmentReference);

    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex flex-col">
            {/* Header */}
            <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 flex-shrink-0">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"
                    >
                        <X size={20} />
                    </button>
                    <div className="flex items-center gap-3">
                        <FileText size={18} className="text-primary-600" />
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span>Shipment {shipmentReference}</span>
                            <span className="text-slate-300">/</span>
                            <span className="font-semibold text-slate-900">Master File</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors">
                        <HelpCircle size={20} />
                    </button>
                    <Button variant="outline" className="h-9 px-4 gap-2 border-slate-200 text-slate-700 font-semibold text-sm">
                        <Save size={16} />
                        Save
                    </Button>
                    <Button className="h-9 px-4 gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm">
                        <Check size={16} />
                        Save & Quit
                    </Button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Internal Sidebar */}
                <aside className="w-64 bg-[#f8faff] border-r border-slate-100 flex flex-col flex-shrink-0">
                    <div className="p-4 border-b border-slate-100">
                        <button className="flex items-center justify-between w-full text-slate-600 font-bold text-xs uppercase tracking-wider">
                            Documents
                            <ChevronDown size={14} />
                        </button>
                    </div>
                    <nav className="flex-1 overflow-y-auto py-2">
                        {documents.map((doc) => (
                            <div
                                key={doc.id}
                                className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors relative ${doc.id === activeSection
                                    ? 'bg-primary-50 text-primary-700'
                                    : 'text-slate-600 hover:bg-slate-100'
                                    }`}
                                onClick={() => setActiveSection(doc.id)}
                            >
                                {doc.id === activeSection && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-600" />}
                                <div className={`p-1 rounded ${doc.id === activeSection ? 'bg-primary-100' : ''}`}>
                                    {doc.type === 'master' ? <FileText size={16} /> : <FileSpreadsheet size={16} />}
                                </div>
                                <span className="text-[13px] font-semibold">{doc.name}</span>
                            </div>
                        ))}
                    </nav>
                    <div className="p-4 bg-white border-t border-slate-100 space-y-2">
                        <button className="flex items-center gap-2 text-[13px] font-bold text-primary-600 hover:text-primary-700 w-full px-2 py-1.5 rounded transition-colors">
                            <Plus size={16} />
                            Create documents...
                        </button>
                        <button className="flex items-center gap-2 text-[13px] font-bold text-slate-600 hover:text-slate-700 w-full px-2 py-1.5 rounded transition-colors">
                            <Upload size={16} />
                            Upload Files
                        </button>
                    </div>
                </aside>

                {/* Content Area */}
                <main className="flex-1 bg-white overflow-y-auto p-6 pt-4">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Master File</h2>

                        <ShipmentInfoSection
                            shipmentReference={shipmentReference}
                            formData={formData}
                            setFormData={setFormData}
                            options={options}
                            dropdownLoading={dropdownLoading}
                            handleFieldChange={handleFieldChange}
                        />

                        <PartiesSection
                            formData={formData}
                            options={options}
                            dropdownLoading={dropdownLoading}
                            handleFieldChange={handleFieldChange}
                            handleCreateContact={handleCreateContact}
                            freightType={freightType}
                            setFreightType={setFreightType}
                        />

                        <LogisticsDetailsSection
                            formData={formData}
                            handleFieldChange={handleFieldChange}
                            options={options}
                            dropdownLoading={dropdownLoading}
                        />

                        <ProductTable
                            products={products}
                            updateProduct={updateProduct}
                            addProduct={addProduct}
                            removeProduct={removeProduct}
                            activeProductMenu={activeProductMenu}
                            setActiveProductMenu={setActiveProductMenu}
                            activeCurrency={activeCurrency}
                        />

                        <FinancialsSection
                            additionalCharges={additionalCharges}
                            updateCharge={updateCharge}
                            addCharge={addCharge}
                            removeCharge={removeCharge}
                            formData={formData}
                            setFormData={setFormData}
                            options={options}
                            dropdownLoading={dropdownLoading}
                            handleFieldChange={handleFieldChange}
                            activeCurrency={activeCurrency}
                            totals={totals}
                        />
                    </div>
                </main>
            </div>

            <CreateContactModal
                isOpen={createModalState.isOpen}
                onClose={() => setCreateModalState({ ...createModalState, isOpen: false })}
                onSubmit={handleModalSubmit}
                initialName={createModalState.initialName}
                initialType={createModalState.initialType}
            />
        </div>
    );
};

export default MasterFileForm;
