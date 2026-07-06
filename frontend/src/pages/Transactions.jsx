import { useEffect, useState, useCallback } from 'react';
import { FaPlus } from 'react-icons/fa';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Layout from '../components/Layout';
import Loader from '../components/Loader';
import FilterBar from '../components/FilterBar';
import TransactionTable from '../components/TransactionTable';
import TransactionModal from '../components/TransactionModal';
import ConfirmDialog from '../components/ConfirmDialog';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [filters, setFilters] = useState({
    search: '',
    month: '',
    type: 'all',
    category: 'all',
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10, ...filters };
      if (!params.month) delete params.month;
      const { data } = await api.get('/transactions', { params });
      setTransactions(data.transactions);
      setPages(data.pages);
      setTotal(data.total);
    } catch (error) {
      toast.error('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  }, [page, filters]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const handleAdd = () => {
    setEditingTransaction(null);
    setModalOpen(true);
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setModalOpen(true);
  };

  const handleSubmit = async (formData) => {
    setSaving(true);
    try {
      if (editingTransaction) {
        await api.put(`/transactions/${editingTransaction._id}`, formData);
        toast.success('Transaction updated successfully');
      } else {
        await api.post('/transactions', formData);
        toast.success('Transaction added successfully');
      }
      setModalOpen(false);
      fetchTransactions();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    setDeleting(true);
    try {
      await api.delete(`/transactions/${deleteTarget._id}`);
      toast.success('Transaction deleted');
      setDeleteTarget(null);
      fetchTransactions();
    } catch (error) {
      toast.error('Failed to delete transaction');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-slate-400 text-sm">
            {total} transaction{total !== 1 ? 's' : ''} found
          </p>
          <button onClick={handleAdd} className="btn-primary flex items-center gap-2 w-fit">
            <FaPlus className="text-xs" /> Add Transaction
          </button>
        </div>

        <div className="glass-card p-4 sm:p-5">
          <FilterBar filters={filters} onChange={setFilters} />
        </div>

        <div className="glass-card p-4 sm:p-5">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader size="lg" />
            </div>
          ) : (
            <>
              <TransactionTable
                transactions={transactions}
                onEdit={handleEdit}
                onDelete={setDeleteTarget}
              />
              {pages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-5 pt-4 border-t border-white/10">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="btn-secondary px-3 py-1.5 text-sm disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-slate-400 px-2">
                    Page {page} of {pages}
                  </span>
                  <button
                    disabled={page >= pages}
                    onClick={() => setPage((p) => p + 1)}
                    className="btn-secondary px-3 py-1.5 text-sm disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <TransactionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingTransaction}
        loading={saving}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete transaction?"
        message={`Are you sure you want to delete this ${deleteTarget?.category} transaction? This action cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </Layout>
  );
};

export default Transactions;
