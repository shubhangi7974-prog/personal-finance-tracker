import { FaExclamationTriangle } from 'react-icons/fa';

const ConfirmDialog = ({ open, title, message, onConfirm, onCancel, loading }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="glass-card !bg-slate-900/95 w-full max-w-sm p-6 animate-slide-up">
        <div className="w-11 h-11 rounded-xl bg-rose-500/15 flex items-center justify-center mb-4">
          <FaExclamationTriangle className="text-rose-400 text-lg" />
        </div>
        <h3 className="text-lg font-semibold text-white mb-1.5">{title}</h3>
        <p className="text-sm text-slate-400 mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel} className="btn-secondary" disabled={loading}>
            Cancel
          </button>
          <button onClick={onConfirm} className="btn-danger" disabled={loading}>
            {loading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
