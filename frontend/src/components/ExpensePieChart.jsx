import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { getCategoryMeta } from '../utils/categories';
import { formatCurrency } from '../utils/formatCurrency';
import EmptyState from './EmptyState';

ChartJS.register(ArcElement, Tooltip, Legend);

const ExpensePieChart = ({ data = [] }) => {
  if (!data.length) {
    return <EmptyState icon="wallet" title="No expense data" description="Add some expense transactions to see your category breakdown." />;
  }

  const sorted = [...data].sort((a, b) => b.amount - a.amount);

  const chartData = {
    labels: sorted.map((d) => d.category),
    datasets: [
      {
        data: sorted.map((d) => d.amount),
        backgroundColor: sorted.map((d) => getCategoryMeta(d.category).color),
        borderColor: 'rgba(15, 23, 42, 0.8)',
        borderWidth: 2,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#cbd5e1',
          padding: 14,
          usePointStyle: true,
          pointStyle: 'circle',
          font: { size: 12 },
        },
      },
      tooltip: {
        backgroundColor: '#1e1b4b',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: (ctx) => `${ctx.label}: ${formatCurrency(ctx.parsed)}`,
        },
      },
    },
  };

  return (
    <div className="h-72">
      <Pie data={chartData} options={options} />
    </div>
  );
};

export default ExpensePieChart;
