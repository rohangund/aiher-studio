import * as XLSX from 'xlsx';
import { LedgerEntry } from './types';

function formatRowsForExport(entries: LedgerEntry[]) {
  return entries.map((e) => ({
    Date: e.entryDate,
    'Voucher Type': e.voucherType,
    Particulars: e.particulars,
    Quantity: e.quantity,
    'Credit / Income (INR)': e.incomeAmount,
    'Debit / Expense (INR)': e.expenseAmount,
    'Net Amount (INR)': e.incomeAmount - e.expenseAmount,
  }));
}

export function downloadExcelLedger(entries: LedgerEntry[], businessName = 'AIHer_Business') {
  const rows = formatRowsForExport(entries);
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Hisob_Ledger');

  const safeName = businessName.replace(/[^a-zA-Z0-9_-]/g, '_');
  XLSX.writeFile(workbook, `${safeName}_Ledger.xlsx`);
}

export function downloadTallyCsv(entries: LedgerEntry[], businessName = 'AIHer_Business') {
  const rows = formatRowsForExport(entries);
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const csv = XLSX.utils.sheet_to_csv(worksheet);

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = businessName.replace(/[^a-zA-Z0-9_-]/g, '_');
  link.href = url;
  link.setAttribute('download', `${safeName}_Tally_Import.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
