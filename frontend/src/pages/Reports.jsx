import { useEffect, useState } from 'react';
import { FaDownload } from 'react-icons/fa';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Layout from '../components/Layout';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { getCategoryMeta } from '../utils/categories';
import { formatCurrency, formatMonthInput } from '../utils/formatCurrency';
import { downloadBlobAsFile } from '../utils/exportCSV';

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

const Reports = () => {
  const [year, setYear] = useState(currentYear);
  const [month, setMonth] = useState(formatMonthInput());
  const [reportType, setReportType] = useState('expense');
  const [monthlyReport, setMonthlyReport] = useState(null);
  const [categoryReport, setCategoryReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const [monthlyRes, categoryRes] = await Promise.all([
        api.get('/reports/monthly', { params: { year } }),
        api.get('/reports/category', { params: { type: reportType, month } }),
      ]);
      setMonthlyReport(monthlyRes.data);
      setCategoryReport(categoryRes.data);
    } catch (error) {
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [year, month, reportType]);

  const handleExport = async () => {
    setExporting(true);
    try {
      const response = await api.get('/reports/export', { responseType: 'blob' });
      downloadBlobAsFile(response.data, `transactions_${Date.now()}.csv`);
      toast.success('Transactions exported successfully');
    } catch (error) {
      toast.error('Failed to export transactions');
    } finally {
      setExporting(false);
    }
  };

  const maxMonthValue = monthlyReport
    ? Math.max(...monthlyReport.months.map((m) => Math.max(m.income, m.expense)), 1)
    : 1;

  return (
    <Layout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-slate-400 text-sm">Analyze your financial trends and export your data</p>
          <button onClick={handleExport} className="btn-primary flex items-center gap-2 w-fit" disabled={exporting}>
            <FaDownload className="text-xs" /> {exporting ? 'Exporting...' : 'Export CSV'}
          </button>
        </div>

        {/* Monthly Report */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div>
              <h3 className="text-base font-semibold text-white">Monthly Report</h3>
              <p className="text-xs text-slate-500">Income vs expense for each month of {year}</p>
            </div>
            <select className="input-field w-32" value={year} onChange={(e) => setYear(Number(e.target.value))}>
              {years.map((y) => (
                <option key={y} value={y} className="bg-slate-900">
                  {y}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader size="lg" />
            </div>
          ) : (
            <div className="space-y-3">
              {monthlyReport.months.map((m) => (
                <div key={m.month} className="flex items-center gap-3">
                  <span className="w-20 text-xs text-slate-400 shrink-0">{m.month.slice(0, 3)}</span>
                  <div className="flex-1 flex gap-1 h-6">
                    <div
                      className="bg-emerald-500/70 rounded-md transition-all duration-500"
                      style={{ width: `${(m.income / maxMonthValue) * 100}%`, minWidth: m.income > 0 ? '4px' : 0 }}
                      title={`Income: ${formatCurrency(m.income)}`}
                    />
                    <div
                      className="bg-rose-500/70 rounded-md transition-all duration-500"
                      style={{ width: `${(m.expense / maxMonthValue) * 100}%`, minWidth: m.expense > 0 ? '4px' : 0 }}
                      title={`Expense: ${formatCurrency(m.expense)}`}
                    />
                  </div>
                  <span
                    className={`w-24 text-right text-xs font-semibold shrink-0 ${
                      m.balance >= 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {formatCurrency(m.balance)}
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-4 pt-3 mt-2 border-t border-white/10 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/70" /> Income
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-rose-500/70" /> Expense
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Category-wise Report */}
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div>
              <h3 className="text-base font-semibold text-white">Category-wise Report</h3>
              <p className="text-xs text-slate-500">Breakdown by category for the selected month</p>
            </div>
            <div className="flex gap-2">
              <select
                className="input-field w-36"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option value="expense" className="bg-slate-900">Expense</option>
                <option value="income" className="bg-slate-900">Income</option>
              </select>
              <input
                type="month"
                className="input-field w-40"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader size="lg" />
            </div>
          ) : categoryReport.categories.length === 0 ? (
            <EmptyState
              icon="inbox"
              title="No data for this period"
              description="Try selecting a different month or transaction type."
            />
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-sm text-slate-400">Total {reportType}</span>
                <span className="text-lg font-bold text-white">{formatCurrency(categoryReport.total)}</span>
              </div>
              {categoryReport.categories.map((c) => {
                const meta = getCategoryMeta(c.category);
                const Icon = meta.icon;
                return (
                  <div key={c.category} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-lg ${meta.bg} flex items-center justify-center`}>
                          <Icon className={`text-xs ${meta.text}`} />
                        </div>
                        <span className="text-slate-200 font-medium">{c.category}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400 text-xs">{c.percentage}%</span>
                        <span className="text-slate-200 font-semibold w-20 text-right">
                          {formatCurrency(c.amount)}
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${c.percentage}%`, backgroundColor: meta.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Reports;
