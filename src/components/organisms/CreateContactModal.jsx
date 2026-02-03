import React, { useState, useEffect } from 'react';
import { X, Upload, Info, Check, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

const CreateContactModal = ({ isOpen, onClose, onSubmit, initialName = "", initialType = "customer" }) => {
    const [activeTab, setActiveTab] = useState('other');
    const [contactType, setContactType] = useState(initialType);
    const [formData, setFormData] = useState({
        companyName: '',
        primaryFirstName: '',
        primaryLastName: '',
        email: '',
        streetAddress: '',
        streetAddress2: '',
        city: '',
        state: '',
        postalCode: '',
        country: '',
        telephone: '',
        fax: '',
        additionalField1: '',
        additionalField2: '',
        additionalField3: '',
        defaultSellPrice: '',
        defaultBuyPrice: '',
        forwarderServices: {
            certificateOfOrigin: false,
            aqisCertificates: false,
            insurance: false,
            cartagePickup: false,
            fumigation: false,
            dutyDrawback: false,
            exportDeclarationNumber: false
        },
        termsAndConditions: ''
    });

    useEffect(() => {
        if (isOpen) {
            setFormData(prev => ({ ...prev, companyName: initialName }));
            setContactType(initialType);
        }
    }, [isOpen, initialName, initialType]);

    if (!isOpen) return null;

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleServiceToggle = (service) => {
        setFormData(prev => ({
            ...prev,
            forwarderServices: {
                ...prev.forwarderServices,
                [service]: !prev.forwarderServices[service]
            }
        }));
    };

    const tabs = [
        { id: 'other', label: 'Other details' },
        ...(contactType === 'forwarding_agent' ? [{ id: 'forwarding', label: 'Forwarding Services', icon: Info }] : []),
        { id: 'additional', label: 'Additional fields' },
        { id: 'default', label: 'Default settings' }
    ];

    const FormField = ({ label, required, children, className = "" }) => (
        <div className={cn("grid grid-cols-[160px_1fr] items-baseline gap-6 mb-5", className)}>
            <label className={cn(
                "text-[12px] uppercase tracking-wider font-bold text-right",
                required ? "text-rose-500" : "text-slate-400"
            )}>
                {label} {required && <span>*</span>}
            </label>
            <div className="relative">
                {children}
            </div>
        </div>
    );

    const Input = ({ className, ...props }) => (
        <input
            className={cn(
                "w-full h-11 px-4 rounded-lg border border-slate-200 bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none text-[14px] text-slate-800 placeholder:text-slate-400 font-semibold shadow-sm",
                className
            )}
            {...props}
        />
    );

    const RadioGroup = ({ options, value, onChange }) => (
        <div className="flex items-center gap-6 ml-1">
            {options.map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                        <input
                            type="radio"
                            className="peer sr-only"
                            name="contactType"
                            value={opt.value}
                            checked={value === opt.value}
                            onChange={() => onChange(opt.value)}
                        />
                        <div className="w-4 h-4 rounded-full border border-slate-300 peer-checked:border-primary-600 peer-checked:border-[5px] transition-all group-hover:border-primary-500" />
                    </div>
                    <span className="text-[13px] font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{opt.label}</span>
                </label>
            ))}
        </div>
    );

    const CheckboxItem = ({ label, checked, onChange }) => (
        <label className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white border border-slate-100 hover:border-primary-200 hover:shadow-md hover:shadow-primary-500/5 transition-all cursor-pointer group">
            <div className={cn(
                "w-5 h-5 rounded-md border flex items-center justify-center transition-all",
                checked ? "bg-primary-600 border-primary-600 shadow-sm shadow-primary-500/30" : "bg-white border-slate-300 group-hover:border-primary-400"
            )}>
                {checked && <Check size={14} className="text-white" />}
            </div>
            <span className="text-[13px] font-bold text-slate-700">{label}</span>
            <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
        </label>
    );

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-[2px] z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-[24px] shadow-2xl w-full max-w-4xl flex flex-col max-h-[92vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-100">
                {/* Header */}
                <header className="flex items-center justify-between px-8 py-5 border-b border-slate-50">
                    <h2 className="text-[20px] font-black text-slate-900 uppercase tracking-tight">Create Contact</h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors">
                        <X size={20} />
                    </button>
                </header>

                <div className="flex-1 overflow-y-auto p-10 pt-8 custom-scrollbar">
                    {/* Top Section */}
                    <div className="space-y-6 mb-10">
                        <FormField label="Company Name" required>
                            <div className="flex gap-4">
                                <Input
                                    placeholder="Company name"
                                    value={formData.companyName}
                                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                                    className="bg-[#FFFBEB] border-[#FEF3C7] text-slate-900 text-[16px] h-12"
                                />
                                <Button variant="outline" className="flex-shrink-0 gap-2 border-slate-200 text-primary-600 font-bold text-[13px] h-12 px-5 hover:bg-primary-50 hover:border-primary-200 transition-all">
                                    <Upload size={16} />
                                    Upload Logo
                                </Button>
                            </div>
                            <div className="mt-5">
                                <RadioGroup
                                    value={contactType}
                                    onChange={setContactType}
                                    options={[
                                        { label: 'Customer', value: 'customer' },
                                        { label: 'Supplier', value: 'supplier' },
                                        { label: 'Forwarding Agent', value: 'forwarding_agent' },
                                        { label: 'Carrier', value: 'carrier' },
                                        { label: 'Other', value: 'other' }
                                    ]}
                                />
                            </div>
                        </FormField>

                        <FormField label="Primary Person">
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    placeholder="First name"
                                    value={formData.primaryFirstName}
                                    onChange={(e) => handleInputChange('primaryFirstName', e.target.value)}
                                />
                                <Input
                                    placeholder="Last name"
                                    value={formData.primaryLastName}
                                    onChange={(e) => handleInputChange('primaryLastName', e.target.value)}
                                />
                            </div>
                        </FormField>

                        <FormField label="Email">
                            <Input
                                placeholder="name@email.com"
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                            />
                        </FormField>
                    </div>

                    {/* Tabs */}
                    <div className="border-b border-slate-100 mb-10 flex items-center gap-8 overflow-x-auto no-scrollbar scroll-smooth">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "pb-4 text-[13px] font-black uppercase tracking-widest transition-all relative whitespace-nowrap flex items-center gap-2",
                                    activeTab === tab.id ? "text-primary-600" : "text-slate-400 hover:text-slate-600"
                                )}
                            >
                                {tab.label}
                                {tab.icon && <tab.icon size={14} className="stroke-[3px]" />}
                                {activeTab === tab.id && (
                                    <div className="absolute -bottom-px left-0 right-0 h-[3px] bg-primary-600 rounded-full shadow-[0_2px_8px_rgba(37,99,235,0.4)]" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="min-h-[400px]">
                        {activeTab === 'other' && (
                            <div className="space-y-6">
                                <FormField label="Street Address">
                                    <div className="space-y-4">
                                        <Input
                                            placeholder="Street Address"
                                            value={formData.streetAddress}
                                            onChange={(e) => handleInputChange('streetAddress', e.target.value)}
                                        />
                                        <Input
                                            placeholder="Apartment, suite, etc. (optional)"
                                            value={formData.streetAddress2}
                                            onChange={(e) => handleInputChange('streetAddress2', e.target.value)}
                                        />
                                        <Input
                                            placeholder="City"
                                            value={formData.city}
                                            onChange={(e) => handleInputChange('city', e.target.value)}
                                        />
                                        <div className="grid grid-cols-2 gap-4">
                                            <Input
                                                placeholder="State"
                                                value={formData.state}
                                                onChange={(e) => handleInputChange('state', e.target.value)}
                                            />
                                            <Input
                                                placeholder="Postal / ZIP Code"
                                                value={formData.postalCode}
                                                onChange={(e) => handleInputChange('postalCode', e.target.value)}
                                            />
                                        </div>
                                        <div className="relative group">
                                            <select
                                                className="w-full h-11 px-4 rounded-lg border border-slate-200 bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none text-[14px] text-slate-800 appearance-none font-bold group-hover:border-slate-300"
                                                value={formData.country}
                                                onChange={(e) => handleInputChange('country', e.target.value)}
                                            >
                                                <option value="" disabled>Select Country</option>
                                                <option value="US">United States</option>
                                                <option value="AU">Australia</option>
                                                <option value="IN">India</option>
                                                <option value="GB">United Kingdom</option>
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-slate-600 transition-colors">
                                                <ChevronDown size={18} />
                                            </div>
                                        </div>
                                    </div>
                                </FormField>
                                <FormField label="Contact info">
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            placeholder="Telephone"
                                            value={formData.telephone}
                                            onChange={(e) => handleInputChange('telephone', e.target.value)}
                                        />
                                        <Input
                                            placeholder="Fax"
                                            value={formData.fax}
                                            onChange={(e) => handleInputChange('fax', e.target.value)}
                                        />
                                    </div>
                                </FormField>
                            </div>
                        )}

                        {activeTab === 'forwarding' && (
                            <div className="space-y-10">
                                <FormField label="Forwarder to arrange:">
                                    <div className="grid grid-cols-2 gap-4">
                                        <CheckboxItem
                                            label="Certificate of Origin"
                                            checked={formData.forwarderServices.certificateOfOrigin}
                                            onChange={() => handleServiceToggle('certificateOfOrigin')}
                                        />
                                        <CheckboxItem
                                            label="Fumigation"
                                            checked={formData.forwarderServices.fumigation}
                                            onChange={() => handleServiceToggle('fumigation')}
                                        />
                                        <CheckboxItem
                                            label="AQIS Certificates"
                                            checked={formData.forwarderServices.aqisCertificates}
                                            onChange={() => handleServiceToggle('aqisCertificates')}
                                        />
                                        <CheckboxItem
                                            label="Duty Drawback"
                                            checked={formData.forwarderServices.dutyDrawback}
                                            onChange={() => handleServiceToggle('dutyDrawback')}
                                        />
                                        <CheckboxItem
                                            label="Insurance"
                                            checked={formData.forwarderServices.insurance}
                                            onChange={() => handleServiceToggle('insurance')}
                                        />
                                        <CheckboxItem
                                            label="Export Declaration Number"
                                            checked={formData.forwarderServices.exportDeclarationNumber}
                                            onChange={() => handleServiceToggle('exportDeclarationNumber')}
                                        />
                                        <CheckboxItem
                                            label="Cartage / Pickup"
                                            checked={formData.forwarderServices.cartagePickup}
                                            onChange={() => handleServiceToggle('cartagePickup')}
                                        />
                                    </div>
                                </FormField>
                                <FormField label="Terms & Conditions">
                                    <textarea
                                        className="w-full p-5 rounded-2xl border border-slate-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none text-[14px] text-slate-800 h-48 resize-none font-semibold placeholder:text-slate-400 hover:border-slate-300"
                                        placeholder="Paste your Forwarding Agent's Terms & Conditions here..."
                                        value={formData.termsAndConditions}
                                        onChange={(e) => handleInputChange('termsAndConditions', e.target.value)}
                                    />
                                </FormField>
                            </div>
                        )}

                        {activeTab === 'additional' && (
                            <div className="space-y-6 pt-2">
                                <FormField label="Additional fields">
                                    <div className="space-y-4">
                                        <Input
                                            placeholder="Additional field 1"
                                            value={formData.additionalField1}
                                            onChange={(e) => handleInputChange('additionalField1', e.target.value)}
                                        />
                                        <Input
                                            placeholder="Additional field 2"
                                            value={formData.additionalField2}
                                            onChange={(e) => handleInputChange('additionalField2', e.target.value)}
                                        />
                                        <Input
                                            placeholder="Additional field 3"
                                            value={formData.additionalField3}
                                            onChange={(e) => handleInputChange('additionalField3', e.target.value)}
                                        />
                                    </div>
                                </FormField>
                            </div>
                        )}

                        {activeTab === 'default' && (
                            <div className="space-y-8 pt-2">
                                <FormField label="Default Sell Price">
                                    <div className="relative group">
                                        <select
                                            className="w-full h-11 px-4 rounded-lg border border-slate-200 bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none text-[14px] text-slate-800 appearance-none font-bold group-hover:border-slate-300"
                                            value={formData.defaultSellPrice}
                                            onChange={(e) => handleInputChange('defaultSellPrice', e.target.value)}
                                        >
                                            <option value="">Sell Price (Default)</option>
                                            <option value="standard">Standard Rate</option>
                                            <option value="premium">Premium Rate</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-slate-600 transition-colors">
                                            <ChevronDown size={18} />
                                        </div>
                                    </div>
                                </FormField>
                                <FormField label="Default Buy Price">
                                    <div className="relative group">
                                        <select
                                            className="w-full h-11 px-4 rounded-lg border border-slate-200 bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/5 transition-all outline-none text-[14px] text-slate-800 appearance-none font-bold group-hover:border-slate-300"
                                            value={formData.defaultBuyPrice}
                                            onChange={(e) => handleInputChange('defaultBuyPrice', e.target.value)}
                                        >
                                            <option value="">Buy Price (Default)</option>
                                            <option value="standard">Standard Cost</option>
                                            <option value="discounted">Discounted Cost</option>
                                        </select>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-slate-600 transition-colors">
                                            <ChevronDown size={18} />
                                        </div>
                                    </div>
                                </FormField>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <footer className="flex items-center justify-end gap-3 px-8 py-5 border-t border-slate-50 bg-slate-50/30">
                    <Button variant="outline" onClick={onClose} className="border-slate-200 text-slate-600 font-bold px-8 hover:bg-white hover:border-slate-300 transition-all">
                        Cancel
                    </Button>
                    <Button
                        onClick={() => onSubmit({ ...formData, type: contactType })}
                        className="bg-primary-600 hover:bg-primary-700 text-white font-black uppercase tracking-widest px-10 shadow-xl shadow-primary-600/20 active:scale-[0.98] transition-all h-12"
                        disabled={!formData.companyName}
                    >
                        Submit
                    </Button>
                </footer>
            </div>
        </div>
    );
};

export default CreateContactModal;
