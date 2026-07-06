import { FaEdit, FaTrash, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { getCategoryMeta } from '../utils/categories';
import { formatCurrency, formatDate } from '../utils/formatCurrency';
import EmptyState from './EmptyState';

const TransactionTable = ({ transactions, onEdit, onDelete }) => {
  if (!transactions.length) {
    return (
      <EmptyState
        icon="search"
        title="No transactions found"
        description="Try adjusting your filters or add a new transaction to get started."
      />
    );
  }

  return (
    <div className="overflow-x-auto -mx-2 sm:mx-0">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-400 border-b border-white/10">
            <th className="py-3 px-2 sm:px-3 font-medium">Category</th>
            <th className="py-3 px-2 sm:px-3 font-medium hidden sm:table-cell">Description</th>
            <th className="py-3 px-2 sm:px-3 font-medium">Date</th>
            <th className="py-3 px-2 sm:px-3 font-medium text-right">Amount</th>
            <th className="py-3 px-2 sm:px-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => {
            const meta = getCategoryMeta(t.category);
            const Icon = meta.icon;
            return (
              <tr
                key={t._id}
                className="border-b border-white/5 hover:bg-white/[0.03] transition-colors group"
              >
                <td className="py-3 px-2 sm:px-3">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-lg ${meta.bg} flex items-center justify-center shrink-0`}>
                      <Icon className={`text-xs ${meta.text}`} />
                    </div>
                    <span className="font-medium text-slate-200">{t.category}</span>
                  </div>
                </td>
                <td className="py-3 px-2 sm:px-3 text-slate-400 hidden sm:table-cell max-w-[200px] truncate">
                  {t.description || '—'}
                </td>
                <td className="py-3 px-2 sm:px-3 text-slate-400 whitespace-nowrap">{formatDate(t.date)}</td>
                <td className="py-3 px-2 sm:px-3 text-right">
                  <span
                    className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap ${
                      t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {t.type === 'income' ? <FaArrowUp className="text-[10px]" /> : <FaArrowDown className="text-[10px]" />}
                    {formatCurrency(t.amount)}
                  </span>
                </td>
                <td className="py-3 px-2 sm:px-3">
                  <div className="flex items-center justify-end gap-1.5 opacity-70 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onEdit(t)}
                      className="p-2 rounded-lg text-slate-400 hover:text-primary-400 hover:bg-white/5 transition-colors"
                      aria-label="Edit"
                    >
                      <FaEdit className="text-xs" />
                    </button>
                    <button
                      onClick={() => onDelete(t)}
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-white/5 transition-colors"
                      aria-label="Delete"
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
