import {Trash} from "lucide-react";


function TransactionsExpenseTable({ items = [], onDelete }) {
    return (
        items.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 font-heading shadow-sm">
                <p className="text-center text-slate-500">لا توجد معاملات مصاريف متاحة.</p>
            </div>
        ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mt-5">
            <table className="min-w-full divide-y divide-gray-200 bg-white text-right text-sm">
                <thead className="bg-gray-50 font-medium text-gray-700">
                <tr>
                    <th className="px-4 py-3">رقم المعرف</th>
                    <th className="px-4 py-3">المبلغ</th>
                    <th className="px-4 py-3">نوع الشراء</th>
                    <th className="px-4 py-3">الوقت</th>
                    <th className="px-4 py-3">الإجراء</th>
                 
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-gray-600">
                    {items.map((item)=>{
                        return (
                    <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{item.id}</td>
                        <td className="px-4 py-3">
                            {item.amount}        
                        </td>
                        <td className="px-4 py-3">
                            {item.type === 'expense' ? item.purchaseType : 'N/A'}
                        </td>
                        <td className="px-4 py-3">
                                {item.date || 'غير محدد'}
                        </td>
                        <td className="px-4 py-3">
                            <button
                                type="button"
                                onClick={() => onDelete(item)}
                                aria-label={`حذف المصروف ${item.id}`}
                                className="inline-flex items-center px-gutter-sm py-1 rounded text-light-error"
                            >
                                <span data-design-text-token="label-md">
                                    <Trash className="w-4 h-4" />
                                </span>
                            </button>
                        </td>
                    
                    </tr>
                        )
                    })}
                
                </tbody>
            </table>
        </div>
        )
    ); 
}


export default TransactionsExpenseTable;