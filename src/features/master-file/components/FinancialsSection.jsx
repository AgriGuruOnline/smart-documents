import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { FormField } from '../../../components/ui/FormField';
import { Input } from '../../../components/ui/Input';
import SearchableSelect from '../../../components/ui/SearchableSelect';

const FinancialsSection = ({
    additionalCharges,
    updateCharge,
    addCharge,
    removeCharge,
    formData,
    setFormData,
    options,
    dropdownLoading,
    handleFieldChange,
    activeCurrency,
    totals
}) => {
    return (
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
    );
};

export default FinancialsSection;
