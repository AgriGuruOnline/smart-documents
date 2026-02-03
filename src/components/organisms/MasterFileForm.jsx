import React, { useState, useMemo, useEffect } from 'react';
import incotermsData from '../../data/incoterms.json';
import dispatchData from '../../data/method_of_dispatch.json';
import shipmentTypesData from '../../data/type_of_shipments.json';
import portsDataArray from '../../data/ports.json';
import currenciesData from '../../data/currencies.json';
import docInstructionsData from '../../data/documents_instruction.json';
import freightChargesData from '../../data/freight_charges.json';
import SearchableSelect from '../ui/SearchableSelect';
import { cn } from '../../lib/utils';
import {
    X,
    Save,
    Check,
    Info,
    Users,
    Truck,
    Ship,
    Package,
    ChevronDown,
    Search,
    Plus,
    MoreHorizontal,
    FileText,
    FileSpreadsheet,
    HelpCircle,
    Download,
    Upload,
    Trash2
} from 'lucide-react';
import { Button } from '../ui/Button';
import CreateContactModal from './CreateContactModal';

const MasterFileForm = ({ onClose, shipmentReference, documents = [] }) => {
    const [activeSection, setActiveSection] = useState('master');
    const [freightType, setFreightType] = useState('forwarder');
    const [dropdownLoading, setDropdownLoading] = useState({});
    const [activeProductMenu, setActiveProductMenu] = useState(null);
    const [createModalState, setCreateModalState] = useState({
        isOpen: false,
        initialName: '',
        initialType: 'customer',
        targetField: ''
    });

    // Form State
    const [formData, setFormData] = useState({
        incoterm: '',
        incotermPlace: '',
        dispatchMethod: '',
        shipmentType: '',
        portOfLoading: '',
        portOfDischarge: '',
        finalDestination: '',
        countryOfOrigin: '',
        countryOfFinalDestination: '',
        placeOfReceipt: '',
        preCarriageBy: '',
        currency: 'USD',
        taxName: '',
        taxRate: 0,
        exporter: '',
        consignee: '',
        buyer: '',
        logisticsProvider: '',
        notifyParty: '',
        etd: '',
        eta: '',
        vesselDetail: '',
        voyageNumber: '',
        blNumber: '',
        exportDecNumber: '',
        documentInstructions: '',
        freightCharges: '',
        marineCoverPolicy: '',
        isHazardous: '',
        isLetterOfCredit: '',
        lcNumber: '',
        specialInstructions: ''
    });

    const [contacts, setContacts] = useState([
        { value: 'agri_sea', label: 'Agri Sea Food Stuff', type: 'customer' },
        { value: 'agri_guru', label: 'Agri Guru Online Trade Private Limited', type: 'supplier' },
        { value: 'janki_groups', label: 'Janki Groups of Companies', type: 'forwarding_agent' },
        { value: 'maersk', label: 'Maersk Line', type: 'carrier' },
        { value: 'harshit_chavda', label: 'Harshit Chavda & Companies', type: 'other' }
    ]);

    const [products, setProducts] = useState([
        { id: 1, code: '', description: '', hsCode: '', quantity: 0, uom: '', unitPrice: 0, amount: 0 }
    ]);

    const [additionalCharges, setAdditionalCharges] = useState([
        { id: 1, description: '', amount: 0 }
    ]);

    const handleFieldChange = (field, value) => {
        setDropdownLoading(prev => ({ ...prev, [field]: true }));
        setFormData(prev => ({ ...prev, [field]: value }));
        // Simulate "set" effect as requested
        setTimeout(() => {
            setDropdownLoading(prev => ({ ...prev, [field]: false }));
        }, 800);
    };

    // Process Data
    const portsData = useMemo(() => portsDataArray[0] || {}, []);

    const options = useMemo(() => ({
        incoterms: incotermsData.map(item => ({
            value: item.code,
            label: `${item.code} - ${item.full_name}`
        })),
        dispatch: dispatchData.map(item => ({
            value: item.code,
            label: `${item.full_name} (${item.code})`
        })),
        shipmentTypes: shipmentTypesData.map(item => ({
            value: item.code,
            label: `${item.full_name} (${item.code})`
        })),
        ports: Object.entries(portsData).map(([code, details]) => ({
            value: code,
            label: `${details.name}, ${details.country} (${code})`
        })),
        countries: [...new Set(Object.values(portsData).map(p => p.country))].sort().map(c => ({
            value: c,
            label: c
        })),
        cities: [...new Set(Object.values(portsData).map(p => p.city).filter(Boolean))].sort().map(c => ({
            value: c,
            label: c
        })),
        currencies: currenciesData.map(c => ({
            value: c.code,
            label: `${c.code} - ${c.name}`
        })),
        instructionOptions: docInstructionsData.map(d => ({
            value: d.id,
            label: d.title
        })),
        freightOptions: freightChargesData.map(f => ({
            value: f.id,
            label: f.title
        })),
        suppliers: contacts.filter(c => c.type === 'supplier' || c.type === 'other'),
        customers: contacts.filter(c => c.type === 'customer' || c.type === 'other'),
        forwardersOnly: contacts.filter(c => c.type === 'forwarding_agent' || c.type === 'other'),
        carriersOnly: contacts.filter(c => c.type === 'carrier' || c.type === 'other'),
        allContacts: contacts
    }), [portsData, contacts]);

    const activeCurrency = useMemo(() =>
        currenciesData.find(c => c.code === formData.currency) || currenciesData[0]
        , [formData.currency]);

    const totals = useMemo(() => {
        const subtotal = products.reduce((sum, p) => sum + (p.quantity * p.unitPrice), 0);
        const totalCharges = additionalCharges.reduce((sum, c) => sum + Number(c.amount || 0), 0);
        const taxAmount = (subtotal + totalCharges) * (formData.taxRate / 100);
        const total = subtotal + totalCharges + taxAmount;

        return {
            subtotal,
            totalCharges,
            taxAmount,
            total
        };
    }, [products, additionalCharges, formData.taxRate]);

    const updateProduct = (id, field, value) => {
        setProducts(prev => prev.map(p =>
            p.id === id ? { ...p, [field]: value } : p
        ));
    };

    const addProduct = () => {
        setProducts(prev => [
            ...prev,
            { id: Date.now(), code: '', description: '', hsCode: '', quantity: 0, uom: '', unitPrice: 0, amount: 0 }
        ]);
    };

    const removeProduct = (id) => {
        if (products.length > 1) {
            setProducts(prev => prev.filter(p => p.id !== id));
            setActiveProductMenu(null);
        }
    };

    const updateCharge = (id, field, value) => {
        setAdditionalCharges(prev => prev.map(c =>
            c.id === id ? { ...c, [field]: value } : c
        ));
    };

    const addCharge = () => {
        setAdditionalCharges(prev => [
            ...prev,
            { id: Date.now(), description: '', amount: 0 }
        ]);
    };

    const removeCharge = (id) => {
        if (additionalCharges.length > 1) {
            setAdditionalCharges(prev => prev.filter(c => c.id !== id));
        } else {
            // If it's the last one, just clear it
            setAdditionalCharges([{ id: Date.now(), description: '', amount: 0 }]);
        }
    };

    const handleCreateContact = (name, field) => {
        let initialType = 'other';

        if (field === 'exporter') initialType = 'supplier';
        else if (field === 'consignee' || field === 'buyer') initialType = 'customer';
        else if (field === 'logisticsProvider') {
            initialType = freightType === 'forwarder' ? 'forwarding_agent' : 'other';
        } else if (field === 'notifyParty') initialType = 'other';

        setCreateModalState({
            isOpen: true,
            initialName: name,
            initialType: initialType,
            targetField: field
        });
    };

    const handleModalSubmit = (contactData) => {
        const newContact = {
            value: contactData.companyName.toLowerCase().replace(/\s+/g, '_') + '_' + Date.now(),
            label: contactData.companyName,
            type: contactData.type
        };
        setContacts(prev => [...prev, newContact]);
        handleFieldChange(createModalState.targetField, newContact.value);
        setCreateModalState({ isOpen: false, initialName: '', targetField: '' });
    };


    const SectionHeader = ({ icon: Icon, title, number, actions }) => (
        <div className="flex items-center justify-between mb-6 mt-12 pb-4 border-b border-slate-100 relative">
            <div className="absolute -bottom-px left-0 w-24 h-0.5 bg-primary-600 rounded-full" />
            <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-white border border-slate-200 text-primary-600 shadow-sm transition-all group-hover:border-primary-100 group-hover:bg-primary-50/30">
                    {Icon ? <Icon size={20} /> : <span className="text-base font-bold">{number}</span>}
                </div>
                <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">Section 0{number}</span>
                        <div className="w-1 h-1 rounded-full bg-slate-300" />
                        <span className="text-[10px] font-bold text-primary-600/70 uppercase tracking-widest pl-1">Configuration</span>
                    </div>
                    <h3 className="text-[20px] font-black text-slate-900 tracking-tight leading-none uppercase">{title}</h3>
                </div>
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
    );

    const FormField = ({ label, required, children, className = "", extra }) => (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            <div className="flex items-center justify-between min-h-[18px] mb-0.5 px-0.5">
                <label className="text-[11px] uppercase tracking-[0.1em] font-black text-slate-500 flex items-center gap-1">
                    {label} {required && <span className="text-rose-500">*</span>}
                </label>
                {extra}
            </div>
            <div className="relative group">
                {children}
            </div>
        </div>
    );

    const Input = ({ className, ...props }) => (
        <input
            className={cn(
                "w-full h-10 px-3 rounded-lg border border-slate-200 bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none text-[14px] text-slate-800 placeholder:text-slate-400 hover:border-slate-300",
                className
            )}
            {...props}
        />
    );

    const Select = ({ placeholder = "Select...", icon: Icon, className, children, ...props }) => (
        <div className={cn("relative group", className)}>
            <select
                className="w-full h-10 pl-9 pr-10 appearance-none rounded-lg border border-slate-200 bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none text-[14px] text-slate-800 hover:border-slate-300 cursor-pointer"
                defaultValue=""
                {...props}
            >
                <option value="" disabled>{placeholder}</option>
                {children}
            </select>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                {Icon ? <Icon size={16} /> : <Search size={16} />}
            </div>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <ChevronDown size={14} />
            </div>
        </div>
    );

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

                        {/* Section 1: Shipment Information */}
                        <div className="mb-12">
                            <SectionHeader icon={Info} title="Shipment Info" number="1" />
                            <div className="grid grid-cols-12 gap-x-4 gap-y-3">
                                <FormField label="Shipment Reference" className="col-span-3">
                                    <Input
                                        value={shipmentReference}
                                        disabled
                                        className="bg-slate-50 font-medium cursor-not-allowed border-slate-200 text-slate-500"
                                    />
                                </FormField>
                                <FormField label="Invoice Number" className="col-span-3">
                                    <Input placeholder="Invoice Number" />
                                </FormField>
                                <FormField label="Buyers Reference" className="col-span-3">
                                    <Input placeholder="Buyers Reference" />
                                </FormField>
                                <FormField label="Incoterm" className="col-span-3">
                                    <div className="grid grid-cols-2 gap-2">
                                        <SearchableSelect
                                            placeholder="Term"
                                            options={options.incoterms}
                                            value={formData.incoterm}
                                            onChange={(val) => handleFieldChange('incoterm', val)}
                                            isLoading={dropdownLoading.incoterm}
                                        />
                                        <Input
                                            placeholder="Place"
                                            value={formData.incotermPlace}
                                            onChange={(e) => setFormData(prev => ({ ...prev, incotermPlace: e.target.value }))}
                                        />
                                    </div>
                                </FormField>

                                <FormField label="Method of Dispatch" className="col-span-3">
                                    <SearchableSelect
                                        placeholder="Select..."
                                        options={options.dispatch}
                                        value={formData.dispatchMethod}
                                        onChange={(val) => handleFieldChange('dispatchMethod', val)}
                                        isLoading={dropdownLoading.dispatchMethod}
                                    />
                                </FormField>
                                <FormField label="Type of Shipment" className="col-span-3">
                                    <SearchableSelect
                                        placeholder="Select..."
                                        options={options.shipmentTypes}
                                        value={formData.shipmentType}
                                        onChange={(val) => handleFieldChange('shipmentType', val)}
                                        isLoading={dropdownLoading.shipmentType}
                                    />
                                </FormField>
                                <FormField label="Port of Loading" className="col-span-3">
                                    <SearchableSelect
                                        placeholder="Select..."
                                        options={options.ports}
                                        value={formData.portOfLoading}
                                        onChange={(val) => handleFieldChange('portOfLoading', val)}
                                        isLoading={dropdownLoading.portOfLoading}
                                    />
                                </FormField>
                                <FormField label="Port of discharge" className="col-span-3">
                                    <SearchableSelect
                                        placeholder="Select..."
                                        options={options.ports}
                                        value={formData.portOfDischarge}
                                        onChange={(val) => handleFieldChange('portOfDischarge', val)}
                                        isLoading={dropdownLoading.portOfDischarge}
                                    />
                                </FormField>

                                <FormField label="Final Destination" className="col-span-3">
                                    <SearchableSelect
                                        placeholder="Select..."
                                        icon={Users}
                                        options={options.ports}
                                        value={formData.finalDestination}
                                        onChange={(val) => handleFieldChange('finalDestination', val)}
                                        isLoading={dropdownLoading.finalDestination}
                                    />
                                </FormField>
                                <FormField label="Country of Origin of Goods" className="col-span-3">
                                    <SearchableSelect
                                        placeholder="Select..."
                                        icon={Users}
                                        options={options.countries}
                                        value={formData.countryOfOrigin}
                                        onChange={(val) => handleFieldChange('countryOfOrigin', val)}
                                        isLoading={dropdownLoading.countryOfOrigin}
                                    />
                                </FormField>
                                <FormField label="Country of Final Destination" className="col-span-3">
                                    <SearchableSelect
                                        placeholder="Select..."
                                        icon={Users}
                                        options={options.countries}
                                        value={formData.countryOfFinalDestination}
                                        onChange={(val) => handleFieldChange('countryOfFinalDestination', val)}
                                        isLoading={dropdownLoading.countryOfFinalDestination}
                                    />
                                </FormField>
                                <FormField label="Place of Receipt" className="col-span-3">
                                    <SearchableSelect
                                        placeholder="Select..."
                                        options={options.cities}
                                        value={formData.placeOfReceipt}
                                        onChange={(val) => handleFieldChange('placeOfReceipt', val)}
                                        isLoading={dropdownLoading.placeOfReceipt}
                                    />
                                </FormField>

                                <FormField label="Pre-Carriage By" className="col-span-3">
                                    <SearchableSelect
                                        placeholder="Select..."
                                        icon={Users}
                                        options={options.dispatch}
                                        value={formData.preCarriageBy}
                                        onChange={(val) => handleFieldChange('preCarriageBy', val)}
                                        isLoading={dropdownLoading.preCarriageBy}
                                    />
                                </FormField>
                            </div>
                        </div>

                        {/* Section 2: Parties */}
                        <div className="mb-12">
                            <SectionHeader icon={Users} title="Parties & Contacts" number="2" />
                            <div className="grid grid-cols-12 gap-x-4 gap-y-3">
                                <FormField label="Exporter" className="col-span-4">
                                    <SearchableSelect
                                        placeholder="Find or add a contact"
                                        options={options.suppliers}
                                        value={formData.exporter}
                                        onChange={(val) => handleFieldChange('exporter', val)}
                                        canCreate={true}
                                        onCreate={(val) => handleCreateContact(val, 'exporter')}
                                        isLoading={dropdownLoading.exporter}
                                    />
                                </FormField>
                                <FormField label="Consignee" className="col-span-4">
                                    <SearchableSelect
                                        placeholder="Find or add a contact"
                                        options={options.customers}
                                        value={formData.consignee}
                                        onChange={(val) => handleFieldChange('consignee', val)}
                                        canCreate={true}
                                        onCreate={(val) => handleCreateContact(val, 'consignee')}
                                        isLoading={dropdownLoading.consignee}
                                    />
                                </FormField>
                                <FormField label="Buyer if not Consignee" className="col-span-4">
                                    <SearchableSelect
                                        placeholder="Find or add a contact"
                                        options={options.customers}
                                        value={formData.buyer}
                                        onChange={(val) => handleFieldChange('buyer', val)}
                                        canCreate={true}
                                        onCreate={(val) => handleCreateContact(val, 'buyer')}
                                        isLoading={dropdownLoading.buyer}
                                    />
                                </FormField>

                                <FormField
                                    label="Logistics Provider"
                                    className="col-span-4"
                                    extra={
                                        <div className="flex items-center gap-3">
                                            <label className="flex items-center gap-1.5 cursor-pointer group/radio">
                                                <input
                                                    type="radio"
                                                    checked={freightType === 'forwarder'}
                                                    onChange={() => setFreightType('forwarder')}
                                                    className="w-3.5 h-3.5 text-primary-600 focus:ring-primary-500 border-slate-300"
                                                />
                                                <span className="text-[11px] font-bold text-slate-500 group-hover/radio:text-primary-600 transition-colors">Forwarder</span>
                                            </label>
                                            <label className="flex items-center gap-1.5 cursor-pointer group/radio">
                                                <input
                                                    type="radio"
                                                    checked={freightType === 'carrier'}
                                                    onChange={() => setFreightType('carrier')}
                                                    className="w-3.5 h-3.5 text-primary-600 focus:ring-primary-500 border-slate-300"
                                                />
                                                <span className="text-[11px] font-bold text-slate-500 group-hover/radio:text-primary-600 transition-colors">Carrier</span>
                                            </label>
                                        </div>
                                    }
                                >
                                    <SearchableSelect
                                        placeholder="Find or add a contact"
                                        options={freightType === 'forwarder' ? options.forwardersOnly : options.carriersOnly}
                                        value={formData.logisticsProvider}
                                        onChange={(val) => handleFieldChange('logisticsProvider', val)}
                                        canCreate={true}
                                        onCreate={(val) => handleCreateContact(val, 'logisticsProvider')}
                                        isLoading={dropdownLoading.logisticsProvider}
                                    />
                                </FormField>

                                <FormField label="Notify Party" className="col-span-4">
                                    <SearchableSelect
                                        placeholder="Find or add a contact"
                                        options={options.allContacts}
                                        value={formData.notifyParty}
                                        onChange={(val) => handleFieldChange('notifyParty', val)}
                                        canCreate={true}
                                        onCreate={(val) => handleCreateContact(val, 'notifyParty')}
                                        isLoading={dropdownLoading.notifyParty}
                                    />
                                </FormField>
                            </div>
                        </div>

                        {/* Section 3: Shipping Details */}
                        <div className="mb-12">
                            <SectionHeader icon={Ship} title="Logistics Details" number="3" />
                            <div className="grid grid-cols-12 gap-x-6 gap-y-6">
                                <FormField label="Date of Departure (ETD)" className="col-span-3">
                                    <Input
                                        type="date"
                                        value={formData.etd}
                                        onChange={(e) => handleFieldChange('etd', e.target.value)}
                                    />
                                </FormField>
                                <FormField label="Est. Time of Arrival (ETA)" className="col-span-3">
                                    <Input
                                        type="date"
                                        value={formData.eta}
                                        onChange={(e) => handleFieldChange('eta', e.target.value)}
                                    />
                                </FormField>
                                <FormField label="Vessel / Aircraft / Vehicle" className="col-span-3">
                                    <Input
                                        placeholder="Enter vehicle detail"
                                        value={formData.vesselDetail}
                                        onChange={(e) => handleFieldChange('vesselDetail', e.target.value)}
                                    />
                                </FormField>
                                <FormField label="Voyage / Flight Number" className="col-span-3">
                                    <Input
                                        placeholder="Enter number"
                                        value={formData.voyageNumber}
                                        onChange={(e) => handleFieldChange('voyageNumber', e.target.value)}
                                    />
                                </FormField>

                                <FormField label="Bill of Lading Number" className="col-span-3">
                                    <Input
                                        placeholder="Enter B/L number"
                                        value={formData.blNumber}
                                        onChange={(e) => handleFieldChange('blNumber', e.target.value)}
                                    />
                                </FormField>
                                <FormField label="Export Declaration No." className="col-span-3">
                                    <Input
                                        placeholder="Enter number"
                                        value={formData.exportDecNumber}
                                        onChange={(e) => handleFieldChange('exportDecNumber', e.target.value)}
                                    />
                                </FormField>
                                <FormField label="Document Instructions" className="col-span-3">
                                    <SearchableSelect
                                        placeholder="Select type..."
                                        options={options.instructionOptions}
                                        value={formData.documentInstructions}
                                        onChange={(val) => handleFieldChange('documentInstructions', val)}
                                        isLoading={dropdownLoading.documentInstructions}
                                    />
                                </FormField>
                                <FormField label="Freight Charges" className="col-span-3">
                                    <SearchableSelect
                                        placeholder="Select method..."
                                        options={options.freightOptions}
                                        value={formData.freightCharges}
                                        onChange={(val) => handleFieldChange('freightCharges', val)}
                                        isLoading={dropdownLoading.freightCharges}
                                    />
                                </FormField>

                                <FormField label="Marine Cover Policy No." className="col-span-3">
                                    <Input
                                        placeholder="Enter policy number"
                                        value={formData.marineCoverPolicy}
                                        onChange={(e) => handleFieldChange('marineCoverPolicy', e.target.value)}
                                    />
                                </FormField>
                                <FormField label="Hazardous Goods?" className="col-span-3">
                                    <Select
                                        placeholder="Select..."
                                        value={formData.isHazardous}
                                        onChange={(e) => handleFieldChange('isHazardous', e.target.value)}
                                    >
                                        <option value="yes">Yes</option>
                                        <option value="no">No</option>
                                    </Select>
                                </FormField>
                                <FormField label="Letter of Credit?" className="col-span-3">
                                    <Select
                                        placeholder="Select..."
                                        value={formData.isLetterOfCredit}
                                        onChange={(e) => handleFieldChange('isLetterOfCredit', e.target.value)}
                                    >
                                        <option value="yes">Yes</option>
                                        <option value="no">No</option>
                                    </Select>
                                </FormField>
                                <FormField label="L/C Number" className="col-span-3">
                                    <Input
                                        placeholder="Enter L/C number"
                                        value={formData.lcNumber}
                                        onChange={(e) => handleFieldChange('lcNumber', e.target.value)}
                                        disabled={formData.isLetterOfCredit !== 'yes'}
                                        className={formData.isLetterOfCredit !== 'yes' ? 'bg-slate-50 cursor-not-allowed opacity-60' : ''}
                                    />
                                </FormField>

                                <FormField label="Special Instructions" className="col-span-12">
                                    <textarea
                                        placeholder="Add any specific instructions for the carrier or forwarder..."
                                        value={formData.specialInstructions}
                                        onChange={(e) => handleFieldChange('specialInstructions', e.target.value)}
                                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none text-[14px] text-slate-800 h-28 resize-none hover:border-slate-300 placeholder:text-slate-400 font-medium"
                                    />
                                </FormField>
                            </div>
                        </div>

                        {/* Section 4: Products */}
                        <div className="mb-0">
                            <SectionHeader
                                icon={Package}
                                title="Products"
                                number="4"
                                actions={
                                    <>
                                        <button className="flex items-center gap-1.5 text-primary-600 font-bold text-[13px] px-3 py-1.5 hover:bg-primary-50 rounded-lg transition-colors">
                                            <Upload size={14} />
                                            Import
                                        </button>
                                        <button className="flex items-center gap-1.5 text-slate-500 font-bold text-[13px] px-3 py-1.5 hover:bg-slate-50 rounded-lg transition-colors">
                                            <Download size={14} />
                                            Template
                                        </button>
                                        <button className="flex items-center gap-1.5 text-slate-500 font-bold text-[13px] px-3 py-1.5 hover:bg-slate-50 rounded-lg transition-colors">
                                            <Download size={14} />
                                            Export
                                        </button>
                                    </>
                                }
                            />

                            <div className="overflow-x-auto border border-slate-100 rounded-xl">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50/50">
                                            <th className="w-10"></th>
                                            <th className="text-left py-3 px-4 text-[12px] font-bold text-slate-500 uppercase tracking-wider">Product Code</th>
                                            <th className="text-left py-3 px-4 text-[12px] font-bold text-slate-500 uppercase tracking-wider">Description of Goods</th>
                                            <th className="text-left py-3 px-4 text-[12px] font-bold text-slate-500 uppercase tracking-wider w-32">HS Code</th>
                                            <th className="text-left py-3 px-4 text-[12px] font-bold text-slate-500 uppercase tracking-wider w-24">Quantity</th>
                                            <th className="text-left py-3 px-4 text-[12px] font-bold text-slate-500 uppercase tracking-wider w-32">UOM</th>
                                            <th className="text-left py-3 px-4 text-[12px] font-bold text-slate-500 uppercase tracking-wider w-24 text-right">Unit Price</th>
                                            <th className="text-left py-3 px-4 text-[12px] font-bold text-slate-500 uppercase tracking-wider w-24 text-right">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {products.map((product, index) => (
                                            <tr key={product.id} className="group">
                                                <td className="py-2 px-2 text-center relative">
                                                    {index !== 0 && (
                                                        <>
                                                            <button
                                                                onClick={() => setActiveProductMenu(activeProductMenu === product.id ? null : product.id)}
                                                                className={cn(
                                                                    "p-1.5 rounded transition-colors",
                                                                    activeProductMenu === product.id ? "bg-slate-100 text-slate-800" : "text-slate-400 hover:bg-slate-50 group-hover:text-slate-600"
                                                                )}
                                                            >
                                                                <MoreHorizontal size={14} />
                                                            </button>

                                                            {activeProductMenu === product.id && (
                                                                <div className="absolute left-full top-0 ml-1 z-50 py-1 bg-white rounded-lg shadow-xl border border-slate-100 min-w-32 animate-in fade-in zoom-in-95 duration-100">
                                                                    <button
                                                                        onClick={() => removeProduct(product.id)}
                                                                        className="w-full text-left px-3 py-1.5 text-[13px] font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2"
                                                                    >
                                                                        <Trash2 size={14} />
                                                                        Remove item
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </>
                                                    )}
                                                </td>
                                                <td className="py-2 px-2">
                                                    <Input
                                                        placeholder="Code..."
                                                        value={product.code}
                                                        onChange={(e) => updateProduct(product.id, 'code', e.target.value)}
                                                    />
                                                </td>
                                                <td className="py-2 px-2">
                                                    <Input
                                                        placeholder="Description..."
                                                        value={product.description}
                                                        onChange={(e) => updateProduct(product.id, 'description', e.target.value)}
                                                    />
                                                </td>
                                                <td className="py-2 px-2">
                                                    <Input
                                                        placeholder="HS Code"
                                                        value={product.hsCode}
                                                        onChange={(e) => updateProduct(product.id, 'hsCode', e.target.value)}
                                                    />
                                                </td>
                                                <td className="py-2 px-2">
                                                    <Input
                                                        type="number"
                                                        className="text-right"
                                                        value={product.quantity}
                                                        onChange={(e) => updateProduct(product.id, 'quantity', Number(e.target.value))}
                                                    />
                                                </td>
                                                <td className="py-2 px-2">
                                                    <Input
                                                        placeholder="e.g. PCS"
                                                        value={product.uom}
                                                        onChange={(e) => updateProduct(product.id, 'uom', e.target.value)}
                                                    />
                                                </td>
                                                <td className="py-2 px-2">
                                                    <div className="relative">
                                                        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400">{activeCurrency.symbol}</span>
                                                        <Input
                                                            type="number"
                                                            className="pl-6 text-right"
                                                            value={product.unitPrice}
                                                            onChange={(e) => updateProduct(product.id, 'unitPrice', Number(e.target.value))}
                                                        />
                                                    </div>
                                                </td>
                                                <td className="py-2 px-4 text-right text-sm font-semibold text-slate-600 min-w-[100px]">
                                                    {activeCurrency.symbol} {(product.quantity * product.unitPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <button
                                onClick={addProduct}
                                className="mt-4 flex items-center gap-2 text-primary-600 font-bold text-[14px] px-4 py-2 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
                            >
                                <Plus size={16} />
                                Add another item
                            </button>

                            <div className="mt-12 grid grid-cols-12 gap-8">
                                <div className="col-span-6 space-y-6">
                                    <div className="space-y-4">
                                        <h4 className="text-[13px] font-bold text-slate-700">Additional Charges & Discounts</h4>
                                        {additionalCharges.map((charge, index) => (
                                            <div key={charge.id} className="group relative flex gap-4">
                                                {index !== 0 && (
                                                    <button
                                                        onClick={() => removeCharge(charge.id)}
                                                        className="absolute -left-8 top-1/2 -translate-y-1/2 p-1.5 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-all"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                )}
                                                <Input
                                                    placeholder="Description"
                                                    className="h-10"
                                                    value={charge.description}
                                                    onChange={(e) => updateCharge(charge.id, 'description', e.target.value)}
                                                />
                                                <div className="relative w-32">
                                                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400">{activeCurrency.symbol}</span>
                                                    <Input
                                                        type="number"
                                                        className="pl-6 text-right h-10"
                                                        value={charge.amount}
                                                        onChange={(e) => updateCharge(charge.id, 'amount', e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                        <button
                                            onClick={addCharge}
                                            className="flex items-center gap-2 text-primary-600 font-bold text-[13px]"
                                        >
                                            <Plus size={14} />
                                            Add another line
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <FormField label="Tax Name">
                                            <Input
                                                placeholder="e.g. GST, VAT"
                                                value={formData.taxName}
                                                onChange={(e) => setFormData(p => ({ ...p, taxName: e.target.value }))}
                                            />
                                        </FormField>
                                        <FormField label="Rate">
                                            <div className="relative">
                                                <Input
                                                    type="number"
                                                    className="text-right pr-6"
                                                    value={formData.taxRate}
                                                    onChange={(e) => setFormData(p => ({ ...p, taxRate: Number(e.target.value) }))}
                                                />
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">%</span>
                                            </div>
                                        </FormField>
                                    </div>
                                    <FormField label="Sales Currency" className="w-2/3">
                                        <SearchableSelect
                                            placeholder="Select..."
                                            options={options.currencies}
                                            value={formData.currency}
                                            onChange={(val) => handleFieldChange('currency', val)}
                                            isLoading={dropdownLoading.currency}
                                        />
                                    </FormField>
                                </div>

                                <div className="col-span-6 flex flex-col items-end gap-3 pt-4">
                                    <div className="flex justify-between w-64 text-sm font-medium text-slate-500">
                                        <span>Subtotal</span>
                                        <span className="text-slate-700">{activeCurrency.symbol} {totals.subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                    </div>
                                    <div className="flex justify-between w-64 text-sm font-medium text-slate-500">
                                        <span>Additional Charges</span>
                                        <span className="text-slate-700">{activeCurrency.symbol} {totals.totalCharges.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                    </div>
                                    {formData.taxName && (
                                        <div className="flex justify-between w-64 text-sm font-medium text-slate-500">
                                            <span>{formData.taxName} ({formData.taxRate}%)</span>
                                            <span className="text-slate-700">{activeCurrency.symbol} {totals.taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                        </div>
                                    )}
                                    <div className="w-64 h-24 mt-4 bg-slate-50 rounded-xl flex flex-col justify-center px-6 border border-slate-100">
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Total Amount</span>
                                        <div className="flex justify-between items-baseline">
                                            <span className="text-slate-400 font-medium text-sm">{activeCurrency.symbol}</span>
                                            <span className="text-2xl font-black text-slate-900">{totals.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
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
