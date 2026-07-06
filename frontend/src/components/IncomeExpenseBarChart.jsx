import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { formatCurrency } from '../utils/formatCurrency';
import EmptyState from './EmptyState';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const IncomeExpenseBarChart = ({ data = [] }) => {
  if (!data.length) {
    return <EmptyState icon="inbox" title="No data yet" description="Add transactions to see your income vs expense trend." />;
  }

  const chartData = {
    labels: data.map((d) => d.label),
    datasets: [
      {
        label: 'Income',
        data: data.map((d) => d.income),
        backgroundColor: '#22c55eaa',
        borderRadius: 6,
        maxBarThickness: 28,
      },
      {
        label: 'Expense',
        data: data.map((d) => d.expense),
        backgroundColor: '#f43f5eaa',
        borderRadius: 6,
        maxBarThickness: 28,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#cbd5e1', usePointStyle: true, pointStyle: 'circle', padding: 14, font: { size: 12 } },
      },
      tooltip: {
        backgroundColor: '#1e1b4b',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${formatCurrency(ctx.parsed.y)}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8', font: { size: 11 } },
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.06)' },
        ticks: {
          color: '#94a3b8',
          font: { size: 11 },
          callback: (value) => formatCurrency(value).replace('.00', ''),
        },
      },
    },
  };

  return (
    <div className="h-72">
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default IncomeExpenseBarChart;
