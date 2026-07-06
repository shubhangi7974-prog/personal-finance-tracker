import { NavLink } from 'react-router-dom';
import {
  FaChartPie,
  FaExchangeAlt,
  FaFileAlt,
  FaUserCircle,
  FaWallet,
  FaTimes,
} from 'react-icons/fa';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: FaChartPie },
  { to: '/transactions', label: 'Transactions', icon: FaExchangeAlt },
  { to: '/reports', label: 'Reports', icon: FaFileAlt },
  { to: '/profile', label: 'Profile', icon: FaUserCircle },
];

const Sidebar = ({ open, onClose }) => {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 z-40 transform transition-transform duration-300 ease-in-out
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="h-full m-3 mr-0 lg:mr-0 glass-card flex flex-col p-5">
          <div className="flex items-center justify-between mb-8 px-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-600/30">
                <FaWallet className="text-white text-sm" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">FinTrack</span>
            </div>
            <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
              <FaTimes />
            </button>
          </div>

          <nav className="flex-1 space-y-1.5">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-600/90 text-white shadow-lg shadow-primary-600/20'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                  }`
                }
              >
                <Icon className="text-base shrink-0" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-4 mt-4 border-t border-white/10">
            <p className="text-xs text-slate-500 px-1">FinTrack v1.0</p>
            <p className="text-xs text-slate-600 px-1">Personal Finance Tracker</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
