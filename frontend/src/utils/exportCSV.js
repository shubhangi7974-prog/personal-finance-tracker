export const downloadBlobAsFile = (blobData, filename) => {
  const url = window.URL.createObjectURL(new Blob([blobData]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

// Fallback client-side CSV export (used if needed outside the export API endpoint)
export const exportTransactionsToCSV = (transactions, filename = 'transactions.csv') => {
  const header = ['Date', 'Type', 'Category', 'Description', 'Amount'];
  const rows = transactions.map((t) => [
    new Date(t.date).toISOString().split('T')[0],
    t.type,
    t.category,
    `"${(t.description || '').replace(/"/g, '""')}"`,
    t.amount,
  ]);
  const csvContent = [header, ...rows].map((r) => r.join(',')).join('\n');
  downloadBlobAsFile(csvContent, filename);
};
