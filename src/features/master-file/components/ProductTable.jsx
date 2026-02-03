import React from 'react';
import { Package, Upload, Download, Plus, MoreHorizontal, Trash2 } from 'lucide-react';
import { SectionHeader } from '../../../components/ui/SectionHeader';
import { Input } from '../../../components/ui/Input';
import { cn } from '../../../lib/utils';

const ProductTable = ({
    products,
    updateProduct,
    addProduct,
    removeProduct,
    activeProductMenu,
    setActiveProductMenu,
    activeCurrency
}) => {
    return (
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
        </div>
    );
};

export default ProductTable;
