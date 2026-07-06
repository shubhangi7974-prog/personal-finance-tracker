import {
  FaUtensils,
  FaShoppingBag,
  FaHome,
  FaBus,
  FaFilm,
  FaFileInvoiceDollar,
  FaMoneyCheckAlt,
  FaChartLine,
  FaLaptopCode,
  FaEllipsisH,
} from 'react-icons/fa';

export const EXPENSE_CATEGORIES = [
  'Food',
  'Shopping',
  'Rent',
  'Transport',
  'Entertainment',
  'Bills',
  'Others',
];

export const INCOME_CATEGORIES = ['Salary', 'Investment', 'Freelance', 'Others'];

export const ALL_CATEGORIES = [
  'Food',
  'Shopping',
  'Rent',
  'Transport',
  'Entertainment',
  'Bills',
  'Salary',
  'Investment',
  'Freelance',
  'Others',
];

export const CATEGORY_META = {
  Food: { icon: FaUtensils, color: '#f97316', bg: 'bg-orange-500/15', text: 'text-orange-400' },
  Shopping: { icon: FaShoppingBag, color: '#ec4899', bg: 'bg-pink-500/15', text: 'text-pink-400' },
  Rent: { icon: FaHome, color: '#8b5cf6', bg: 'bg-violet-500/15', text: 'text-violet-400' },
  Transport: { icon: FaBus, color: '#06b6d4', bg: 'bg-cyan-500/15', text: 'text-cyan-400' },
  Entertainment: { icon: FaFilm, color: '#eab308', bg: 'bg-yellow-500/15', text: 'text-yellow-400' },
  Bills: { icon: FaFileInvoiceDollar, color: '#ef4444', bg: 'bg-red-500/15', text: 'text-red-400' },
  Salary: { icon: FaMoneyCheckAlt, color: '#22c55e', bg: 'bg-green-500/15', text: 'text-green-400' },
  Investment: { icon: FaChartLine, color: '#10b981', bg: 'bg-emerald-500/15', text: 'text-emerald-400' },
  Freelance: { icon: FaLaptopCode, color: '#6366f1', bg: 'bg-indigo-500/15', text: 'text-indigo-400' },
  Others: { icon: FaEllipsisH, color: '#94a3b8', bg: 'bg-slate-500/15', text: 'text-slate-400' },
};

export const getCategoryMeta = (category) => CATEGORY_META[category] || CATEGORY_META.Others;
