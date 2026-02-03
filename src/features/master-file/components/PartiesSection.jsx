import React from 'react';
import { Users } from 'lucide-react';
import { SectionHeader } from '../../../components/ui/SectionHeader';
import { FormField } from '../../../components/ui/FormField';
import SearchableSelect from '../../../components/ui/SearchableSelect';

const PartiesSection = ({ formData, options, dropdownLoading, handleFieldChange, handleCreateContact, freightType, setFreightType }) => {
    return (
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
    );
};

export default PartiesSection;
