import { formatCurrency } from '../utils/formatCurrency';

const colorMap = {
  indigo: 'from-primary-500/20 to-primary-700/5 text-primary-400',
  green: 'from-emerald-500/20 to-emerald-700/5 text-emerald-400',
  red: 'from-rose-500/20 to-rose-700/5 text-rose-400',
  amber: 'from-amber-500/20 to-amber-700/5 text-amber-400',
};

const StatCard = ({ label, value, icon: Icon, color = 'indigo', isCurrency = true, trend }) => {
  return (
    <div className="glass-card glass-card-hover p-5 animate-slide-up">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400 font-medium mb-1.5">{label}</p>
          <h3 className="text-2xl font-bold text-white tracking-tight">
            {isCurrency ? formatCurrency(value) : value}
          </h3>
          {trend && (
            <p className={`text-xs mt-1.5 font-medium ${trend.positive ? 'text-emerald-400' : 'text-rose-400'}`}>
              {trend.text}
            </p>
          )}
        </div>
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center shrink-0`}>
          <Icon className="text-lg" />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
