import { useEffect, useState } from 'react';
import { FaWallet, FaArrowUp, FaArrowDown, FaCalendarAlt, FaPlus } from 'react-icons/fa';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Layout from '../components/Layout';
import StatCard from '../components/StatCard';
import Loader from '../components/Loader';
import ExpensePieChart from '../components/ExpensePieChart';
import IncomeExpenseBarChart from '../components/IncomeExpenseBarChart';
import EmptyState from '../components/EmptyState';
import TransactionModal from '../components/TransactionModal';
import { getCategoryMeta } from '../utils/categories';
import { formatCurrency, formatDate } from '../utils/formatCurrency';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/reports/dashboard');
      setStats(data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleAddTransaction = async (formData) => {
    setSaving(true);
    try {
      await api.post('/transactions', formData);
      toast.success('Transaction added successfully');
      setModalOpen(false);
      fetchStats();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add transaction');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-32">
          <Loader size="lg" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-slate-400 text-sm">
            Here's an overview of your finances{' '}
            <span className="text-slate-300 font-medium">
              — {stats.transactionCount} transaction{stats.transactionCount !== 1 ? 's' : ''} tracked
            </span>
          </p>
          <button onClick={() => setModalOpen(true)} className="btn-primary flex items-center gap-2 w-fit">
            <FaPlus className="text-xs" /> Add Transaction
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Balance" value={stats.totalBalance} icon={FaWallet} color="indigo" />
          <StatCard label="Total Income" value={stats.totalIncome} icon={FaArrowUp} color="green" />
          <StatCard label="Total Expense" value={stats.totalExpense} icon={FaArrowDown} color="red" />
          <StatCard
            label="This Month's Balance"
            value={stats.monthlyBalance}
            icon={FaCalendarAlt}
            color="amber"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="glass-card p-5">
            <h3 className="text-base font-semibold text-white mb-1">Expense Distribution</h3>
            <p className="text-xs text-slate-500 mb-4">Breakdown of your spending by category</p>
            <ExpensePieChart data={stats.expenseDistribution} />
          </div>
          <div className="glass-card p-5">
            <h3 className="text-base font-semibold text-white mb-1">Income vs Expense</h3>
            <p className="text-xs text-slate-500 mb-4">Last 6 months trend</p>
            <IncomeExpenseBarChart data={stats.monthlyTrend} />
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-base font-semibold text-white mb-4">Recent Transactions</h3>
          {stats.recentTransactions.length === 0 ? (
            <EmptyState
              icon="inbox"
              title="No transactions yet"
              description="Start tracking your income and expenses by adding your first transaction."
              action={
                <button onClick={() => setModalOpen(true)} className="btn-primary">
                  Add Transaction
                </button>
              }
            />
          ) : (
            <div className="space-y-1">
              {stats.recentTransactions.map((t) => {
                const meta = getCategoryMeta(t.category);
                const Icon = meta.icon;
                return (
                  <div
                    key={t._id}
                    className="flex items-center justify-between py-3 px-2 rounded-xl hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-10 h-10 rounded-xl ${meta.bg} flex items-center justify-center shrink-0`}>
                        <Icon className={`text-sm ${meta.text}`} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-slate-200 truncate">{t.category}</p>
                        <p className="text-xs text-slate-500 truncate">
                          {t.description || 'No description'} • {formatDate(t.date)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`font-semibold shrink-0 ml-3 ${
                        t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {t.type === 'income' ? '+' : '-'}
                      {formatCurrency(t.amount)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <TransactionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddTransaction}
        loading={saving}
      />
    </Layout>
  );
};

export default Dashboard;
