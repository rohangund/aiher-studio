'use client';

import { useState } from 'react';
import * as XLSX from 'xlsx';
import {
  FileSpreadsheet,
  Upload,
  Download,
  Plus,
  Trash2,
  AlertCircle,
  CheckCircle2,
  History,
  Info,
} from 'lucide-react';
import StudioShell from '@/components/StudioShell';
import { useStudio } from '@/context/StudioContext';
import { downloadExcelLedger, downloadTallyCsv } from '@/lib/exportExcel';
import { LedgerEntry } from '@/lib/types';

interface ParsedPreviewRow {
  entryDate: string;
  voucherType: 'Sales' | 'Purchase' | 'Expense';
  particulars: string;
  quantity: number;
  incomeAmount: number;
  expenseAmount: number;
  valid: boolean;
  error?: string;
}

export default function AccountingPage() {
  const {
    business,
    ledger,
    addLedgerEntry,
    importLedgerEntries,
    deleteLedgerEntry,
    auditLogs,
    addAuditLog,
  } = useStudio();

  const [area, setArea] = useState<'excel' | 'tally'>('excel');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Manual Entry Form
  const [entryDate, setEntryDate] = useState('2026-11-30');
  const [voucherType, setVoucherType] = useState<LedgerEntry['voucherType']>('Sales');
  const [particulars, setParticulars] = useState('');
  const [category, setCategory] = useState('General');
  const [quantity, setQuantity] = useState('1');
  const [amount, setAmount] = useState('');

  // Import Preview State
  const [previewRows, setPreviewRows] = useState<ParsedPreviewRow[]>([]);
  const [importMessage, setImportMessage] = useState('');

  const filteredLedger = ledger.filter((r) => {
    if (dateFrom && r.entryDate < dateFrom) return false;
    if (dateTo && r.entryDate > dateTo) return false;
    return true;
  });

  const totalRevenue = filteredLedger.reduce((s, r) => s + Number(r.incomeAmount || 0), 0);
  const totalExpenses = filteredLedger.reduce((s, r) => s + Number(r.expenseAmount || 0), 0);
  const netProfitEstimate = totalRevenue - totalExpenses;

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount);
    if (!particulars.trim() || !num) return;
    addLedgerEntry({
      entryDate,
      voucherType,
      particulars: particulars.trim(),
      category,
      quantity: Number(quantity) || 1,
      incomeAmount: voucherType === 'Sales' ? num : 0,
      expenseAmount: voucherType !== 'Sales' ? num : 0,
    });
    setParticulars('');
    setAmount('');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf);
    const sheet = wb.Sheets[wb.SheetNames[0]];
    const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet);

    const parsed: ParsedPreviewRow[] = rawRows.map((row) => {
      const dateStr = String(row['Date'] || row['entryDate'] || new Date().toISOString().slice(0, 10)).slice(0, 10);
      const rawType = String(row['Voucher Type'] || row['voucherType'] || 'Sales');
      const vType: 'Sales' | 'Purchase' | 'Expense' =
        rawType === 'Purchase' ? 'Purchase' : rawType === 'Expense' ? 'Expense' : 'Sales';
      const item = String(row['Particulars'] || row['Item'] || row['particulars'] || '').trim();
      const qty = Number(row['Quantity'] || row['quantity'] || 1);
      const inc = Number(row['Income (₹)'] || row['Income'] || row['incomeAmount'] || 0);
      const exp = Number(row['Expense (₹)'] || row['Expense'] || row['expenseAmount'] || 0);

      const valid = Boolean(item) && !Number.isNaN(inc) && !Number.isNaN(exp) && (inc > 0 || exp > 0);
      return {
        entryDate: dateStr,
        voucherType: vType,
        particulars: item || '(Missing item name)',
        quantity: Number.isNaN(qty) ? 1 : qty,
        incomeAmount: Number.isNaN(inc) ? 0 : inc,
        expenseAmount: Number.isNaN(exp) ? 0 : exp,
        valid,
        error: valid ? undefined : 'Missing item name or zero amount',
      };
    });

    setPreviewRows(parsed);
    setImportMessage('');
  };

  const confirmImport = () => {
    const validRows = previewRows
      .filter((r) => r.valid)
      .map((r) => ({
        entryDate: r.entryDate,
        voucherType: r.voucherType,
        particulars: r.particulars,
        quantity: r.quantity,
        incomeAmount: r.incomeAmount,
        expenseAmount: r.expenseAmount,
      }));
    const added = importLedgerEntries(validRows);
    setPreviewRows([]);
    setImportMessage(`Imported ${added} unique valid rows (duplicates skipped).`);
  };

  const downloadBlankTemplate = () => {
    const ws = XLSX.utils.json_to_sheet([
      {
        Date: '2026-11-30',
        'Voucher Type': 'Sales',
        Particulars: 'Example: Kala Masala 500g',
        Quantity: 5,
        'Income (₹)': 1000,
        'Expense (₹)': 0,
      },
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template');
    XLSX.writeFile(wb, 'AIHer_Studio_Hisob_Template.xlsx');
    addAuditLog('Template Downloaded', 'Blank Excel Template');
  };

  return (
    <StudioShell>
      <div className="space-y-6">
        {/* Area Switcher: A. Excel Workspace vs B. Tally Compatibility */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setArea('excel')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold ${
                area === 'excel'
                  ? 'bg-[#5B2146] text-white'
                  : 'border border-[#EADFD7] bg-white text-[#4A3542]'
              }`}
            >
              <FileSpreadsheet className="h-4 w-4" />
              A. Excel / Spreadsheet Workspace
            </button>
            <button
              type="button"
              onClick={() => setArea('tally')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold ${
                area === 'tally'
                  ? 'bg-[#5B2146] text-white'
                  : 'border border-[#EADFD7] bg-white text-[#4A3542]'
              }`}
            >
              <Download className="h-4 w-4" />
              B. Tally Compatibility
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="rounded-lg border border-[#EADFD7] bg-white px-2 py-1"
            />
            <span>to</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="rounded-lg border border-[#EADFD7] bg-white px-2 py-1"
            />
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#EADFD7] bg-white p-4 shadow-xs">
            <p className="text-xs font-bold text-[#4F7762]">Recorded Revenue</p>
            <p className="mt-1 text-2xl font-extrabold text-[#2A1A24]">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="rounded-2xl border border-[#EADFD7] bg-white p-4 shadow-xs">
            <p className="text-xs font-bold text-[#D96B43]">Recorded Expenses & Purchases</p>
            <p className="mt-1 text-2xl font-extrabold text-[#2A1A24]">
              ₹{totalExpenses.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="rounded-2xl border border-[#EADFD7] bg-white p-4 shadow-xs">
            <p className="text-xs font-bold text-[#5B2146]">Net Profit Estimate</p>
            <p className="mt-1 text-2xl font-extrabold text-[#5B2146]">
              ₹{netProfitEstimate.toLocaleString('en-IN')}
            </p>
            <p className="mt-0.5 text-[10px] text-[#7D6673]">
              Formula: Revenue − Recorded Expenses
            </p>
          </div>
        </div>

        {area === 'excel' ? (
          <div className="space-y-6">
            {/* Add Entry + Import/Export Bar */}
            <div className="grid gap-6 lg:grid-cols-3">
              <form
                onSubmit={handleManualAdd}
                className="space-y-3 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs lg:col-span-2"
              >
                <h2 className="text-sm font-extrabold text-[#2A1A24]">
                  Add Actual Income / Expense Entry
                </h2>
                <div className="grid gap-3 sm:grid-cols-3">
                  <input
                    type="date"
                    value={entryDate}
                    onChange={(e) => setEntryDate(e.target.value)}
                    className="rounded-xl border border-[#EADFD7] px-3 py-2 text-xs"
                  />
                  <select
                    value={voucherType}
                    onChange={(e) => setVoucherType(e.target.value as LedgerEntry['voucherType'])}
                    className="rounded-xl border border-[#EADFD7] px-3 py-2 text-xs"
                  >
                    <option value="Sales">Sales (Income)</option>
                    <option value="Purchase">Purchase (Raw Material)</option>
                    <option value="Expense">Expense</option>
                  </select>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Category (e.g. Masala)"
                    className="rounded-xl border border-[#EADFD7] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    required
                    value={particulars}
                    onChange={(e) => setParticulars(e.target.value)}
                    placeholder="Item / Particulars *"
                    className="rounded-xl border border-[#EADFD7] px-3 py-2 text-xs sm:col-span-2"
                  />
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="Qty"
                      className="w-16 rounded-xl border border-[#EADFD7] px-2 py-2 text-xs"
                    />
                    <input
                      type="number"
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="₹ Amount *"
                      className="flex-1 rounded-xl border border-[#EADFD7] px-3 py-2 text-xs"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#5B2146] px-4 py-2 text-xs font-bold text-white"
                >
                  <Plus className="h-4 w-4" />
                  Add Record
                </button>
              </form>

              {/* Import & Export */}
              <div className="space-y-3 rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
                <h3 className="text-sm font-extrabold text-[#2A1A24]">Import & Export</h3>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#5B2146]/40 bg-[#FAF7F2] px-4 py-2.5 text-xs font-bold text-[#5B2146]">
                  <Upload className="h-4 w-4" />
                  Upload CSV / Excel (.xlsx)
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={downloadBlankTemplate}
                  className="w-full rounded-xl border border-[#EADFD7] bg-white px-3 py-2 text-xs font-bold text-[#4A3542] hover:bg-[#FAF7F2]"
                >
                  Download Blank Template (.xlsx)
                </button>

                <button
                  type="button"
                  disabled={filteredLedger.length === 0}
                  onClick={() => {
                    downloadExcelLedger(filteredLedger, business.businessName || 'AIHer_Studio');
                    addAuditLog('Excel Exported', `${filteredLedger.length} rows`);
                  }}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#4F7762] px-3 py-2 text-xs font-bold text-white disabled:opacity-50"
                >
                  <Download className="h-4 w-4" />
                  Export Excel (.xlsx)
                </button>
              </div>
            </div>

            {importMessage && (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-bold text-[#4F7762]">
                <CheckCircle2 className="h-4 w-4" />
                {importMessage}
              </div>
            )}

            {/* Import Validation Preview */}
            {previewRows.length > 0 && (
              <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-amber-950">
                    Import Preview ({previewRows.filter((r) => r.valid).length} valid /{' '}
                    {previewRows.filter((r) => !r.valid).length} invalid)
                  </h3>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewRows([])}
                      className="rounded-lg bg-white px-3 py-1 text-xs font-bold text-[#4A3542]"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={confirmImport}
                      className="rounded-lg bg-[#5B2146] px-3 py-1 text-xs font-bold text-white"
                    >
                      Confirm Valid Import
                    </button>
                  </div>
                </div>
                <div className="mt-3 max-h-48 overflow-auto text-xs">
                  {previewRows.map((r, i) => (
                    <div
                      key={i}
                      className={`flex items-center justify-between border-b border-amber-200/60 py-1.5 ${
                        r.valid ? 'text-[#2A1A24]' : 'text-rose-700'
                      }`}
                    >
                      <span>
                        {r.entryDate} • {r.voucherType} • {r.particulars}
                      </span>
                      <span>
                        {r.valid ? (
                          `+₹${r.incomeAmount} / -₹${r.expenseAmount}`
                        ) : (
                          <span className="inline-flex items-center gap-1 font-bold">
                            <AlertCircle className="h-3.5 w-3.5" /> {r.error}
                          </span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Ledger Table */}
            <section className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
              <h3 className="text-sm font-extrabold text-[#2A1A24]">
                Ledger Records ({filteredLedger.length})
              </h3>
              {filteredLedger.length === 0 ? (
                <p className="mt-2 text-xs text-[#7D6673]">
                  No records yet. Add a sale/expense above or upload an Excel/CSV file.
                </p>
              ) : (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#EADFD7] text-[#7D6673]">
                      <tr>
                        <th className="py-2 pr-3">Date</th>
                        <th className="py-2 pr-3">Type</th>
                        <th className="py-2 pr-3">Particulars</th>
                        <th className="py-2 pr-3">Qty</th>
                        <th className="py-2 pr-3">Income (₹)</th>
                        <th className="py-2 pr-3">Expense (₹)</th>
                        <th className="py-2">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLedger.map((r) => (
                        <tr key={r.id} className="border-b border-[#FAF7F2]">
                          <td className="py-2 pr-3">{r.entryDate}</td>
                          <td className="py-2 pr-3 font-bold">{r.voucherType}</td>
                          <td className="py-2 pr-3">{r.particulars}</td>
                          <td className="py-2 pr-3">{r.quantity}</td>
                          <td className="py-2 pr-3 font-bold text-[#4F7762]">
                            {r.incomeAmount ? `₹${r.incomeAmount}` : '-'}
                          </td>
                          <td className="py-2 pr-3 font-bold text-[#D96B43]">
                            {r.expenseAmount ? `₹${r.expenseAmount}` : '-'}
                          </td>
                          <td className="py-2">
                            <button
                              type="button"
                              onClick={() => deleteLedgerEntry(r.id)}
                              className="text-rose-600 hover:text-rose-800"
                              title="Delete entry"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        ) : (
          /* B. Tally Compatibility Workspace */
          <div className="space-y-6">
            <div className="flex items-start gap-3 rounded-2xl border border-[#EADFD7] bg-white p-4 text-xs text-[#4A3542] shadow-xs">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5B2146]" />
              <div>
                <strong>Tally Compatibility Mode:</strong> AIHer Studio exports{' '}
                <strong>Tally-compatible CSV/XLSX voucher files</strong> (Sales, Purchase, Expense,
                Ledger Name, Debit/Credit). It does not claim live automatic sync with TallyPrime —
                download the mapped file and import via TallyPrime&apos;s Import Data menu.
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
                <h3 className="text-sm font-extrabold text-[#2A1A24]">
                  Export Tally Voucher CSV
                </h3>
                <p className="mt-1 text-xs text-[#7D6673]">
                  Columns: Date, Voucher Type (Sales/Purchase/Expense), Ledger Name, Particulars,
                  Debit (₹), Credit (₹).
                </p>
                <button
                  type="button"
                  disabled={filteredLedger.length === 0}
                  onClick={() => {
                    downloadTallyCsv(filteredLedger, business.businessName || 'AIHer_Studio');
                    addAuditLog('Tally CSV Exported', `${filteredLedger.length} vouchers`);
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#5B2146] px-4 py-2 text-xs font-bold text-white disabled:opacity-50"
                >
                  <Download className="h-4 w-4" />
                  Download Tally CSV ({filteredLedger.length} vouchers)
                </button>
              </div>

              <div className="rounded-2xl border border-[#EADFD7] bg-white p-5 shadow-xs">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#2A1A24]">
                  <History className="h-4 w-4 text-[#D96B43]" />
                  Audit Trail ({auditLogs.length})
                </h3>
                <div className="mt-2 max-h-40 space-y-1.5 overflow-y-auto text-xs text-[#4A3542]">
                  {auditLogs.length === 0 ? (
                    <p className="text-[#7D6673]">No audit events recorded yet.</p>
                  ) : (
                    auditLogs.slice(0, 10).map((log) => (
                      <div key={log.id} className="rounded-lg bg-[#FAF7F2] px-2.5 py-1.5">
                        <strong>{log.action}:</strong> {log.details}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </StudioShell>
  );
}
