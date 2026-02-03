import React from 'react';
import { Ship } from 'lucide-react';
import { SectionHeader } from '../../../components/ui/SectionHeader';
import { FormField } from '../../../components/ui/FormField';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import SearchableSelect from '../../../components/ui/SearchableSelect';

const LogisticsDetailsSection = ({ formData, handleFieldChange, options, dropdownLoading }) => {
    return (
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
    );
};

export default LogisticsDetailsSection;
