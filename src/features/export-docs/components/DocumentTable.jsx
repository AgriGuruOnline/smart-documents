import React from 'react';
import { ArrowUpDown, FileText, FileSpreadsheet, MoreHorizontal } from 'lucide-react';

const DocumentTable = ({ activeSet, onOpenMasterFile }) => {
    return (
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
                                    onClick={() => doc.type === 'master' && onOpenMasterFile()}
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
    );
};

export default DocumentTable;
