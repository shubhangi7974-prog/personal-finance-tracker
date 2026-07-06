import { FaSearch } from 'react-icons/fa';
import { ALL_CATEGORIES } from '../utils/categories';

const FilterBar = ({ filters, onChange }) => {
  const handle = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-3">
      <div className="relative flex-1 min-w-[200px]">
        <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
        <input
          type="text"
          placeholder="Search transactions..."
          className="input-field pl-10"
          value={filters.search}
          onChange={(e) => handle('search', e.target.value)}
        />
      </div>

      <input
        type="month"
        className="input-field sm:w-44"
        value={filters.month}
        onChange={(e) => handle('month', e.target.value)}
      />

      <select
        className="input-field sm:w-40"
        value={filters.type}
        onChange={(e) => handle('type', e.target.value)}
      >
        <option value="all" className="bg-slate-900">All Types</option>
        <option value="income" className="bg-slate-900">Income</option>
        <option value="expense" className="bg-slate-900">Expense</option>
      </select>

      <select
        className="input-field sm:w-44"
        value={filters.category}
        onChange={(e) => handle('category', e.target.value)}
      >
        <option value="all" className="bg-slate-900">All Categories</option>
        {ALL_CATEGORIES.map((c) => (
          <option key={c} value={c} className="bg-slate-900">
            {c}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;
