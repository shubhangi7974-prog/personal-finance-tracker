import { FaInbox, FaSearch, FaWallet } from 'react-icons/fa';

const ICONS = {
  inbox: FaInbox,
  search: FaSearch,
  wallet: FaWallet,
};

const EmptyState = ({ icon = 'inbox', title, description, action }) => {
  const Icon = ICONS[icon] || FaInbox;

  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 animate-fade-in">
      <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5">
        <Icon className="w-9 h-9 text-slate-500" />
      </div>
      <h3 className="text-lg font-semibold text-slate-200 mb-1.5">{title}</h3>
      {description && <p className="text-sm text-slate-400 max-w-sm mb-5">{description}</p>}
      {action}
    </div>
  );
};

export default EmptyState;
