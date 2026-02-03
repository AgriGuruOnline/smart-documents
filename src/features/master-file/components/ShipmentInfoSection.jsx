import React from 'react';
import { Info } from 'lucide-react';
import { SectionHeader } from '../../../components/ui/SectionHeader';
import { FormField } from '../../../components/ui/FormField';
import { Input } from '../../../components/ui/Input';
import SearchableSelect from '../../../components/ui/SearchableSelect';

const ShipmentInfoSection = ({ shipmentReference, formData, setFormData, options, dropdownLoading, handleFieldChange }) => {
    return (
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
                        options={options.ports}
                        value={formData.finalDestination}
                        onChange={(val) => handleFieldChange('finalDestination', val)}
                        isLoading={dropdownLoading.finalDestination}
                    />
                </FormField>
                <FormField label="Country of Origin of Goods" className="col-span-3">
                    <SearchableSelect
                        placeholder="Select..."
                        options={options.countries}
                        value={formData.countryOfOrigin}
                        onChange={(val) => handleFieldChange('countryOfOrigin', val)}
                        isLoading={dropdownLoading.countryOfOrigin}
                    />
                </FormField>
                <FormField label="Country of Final Destination" className="col-span-3">
                    <SearchableSelect
                        placeholder="Select..."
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
                        options={options.dispatch}
                        value={formData.preCarriageBy}
                        onChange={(val) => handleFieldChange('preCarriageBy', val)}
                        isLoading={dropdownLoading.preCarriageBy}
                    />
                </FormField>
            </div>
        </div>
    );
};

export default ShipmentInfoSection;
