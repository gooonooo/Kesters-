import React, { useState } from 'react';
import { Check, Download, FileText, Plus, Trash2 } from 'lucide-react';

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export const QuotesPreview: React.FC = () => {
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'GBP'>('USD');
  const [taxRate, setTaxRate] = useState<number>(10);
  const [discountPercent, setDiscountPercent] = useState<number>(5);
  const [items, setItems] = useState<LineItem[]>([
    { id: '1', description: 'Enterprise Architecture & Cloud Review', quantity: 1, unitPrice: 4500 },
    { id: '2', description: 'Kestrel Multi-Year Pass (3-Year Growing Co)', quantity: 1, unitPrice: 149 },
    { id: '3', description: 'White-glove CSV Database Migration Audit', quantity: 1, unitPrice: 1200 },
  ]);
  const [exported, setExported] = useState(false);

  const currencySymbols = { USD: '$', EUR: '€', GBP: '£' };
  const symbol = currencySymbols[currency];

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = (taxableAmount * taxRate) / 100;
  const grandTotal = taxableAmount + taxAmount;

  const handleAddItem = () => {
    const newItem: LineItem = {
      id: String(Date.now()),
      description: 'Custom Workflow Integration & Webhook Setup',
      quantity: 1,
      unitPrice: 850,
    };
    setItems((prev) => [...prev, newItem]);
  };

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleExportSim = () => {
    setExported(true);
    setTimeout(() => setExported(false), 2500);
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-4 space-y-4 text-left">
      {/* Header with Currency Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E4E4E7]">
        <div>
          <span className="text-xs font-bold text-[#09090B] flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[#6D28D9]" />
            Quote Generator: #EST-2026-4402
          </span>
          <p className="text-[11px] text-[#71717A]">Generate clean, client-ready proposals in seconds</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#71717A] font-medium">Currency:</span>
          <div className="inline-flex p-0.5 bg-[#FAFAFA] border border-[#E4E4E7] rounded-lg">
            {(['USD', 'EUR', 'GBP'] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                  currency === curr ? 'bg-[#6D28D9] text-white shadow-xs' : 'text-[#71717A] hover:text-[#09090B]'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Line Items Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left min-w-[550px]">
          <thead className="bg-[#FAFAFA] text-[#71717A] border-y border-[#E4E4E7]">
            <tr>
              <th className="py-2 px-3">Description</th>
              <th className="py-2 px-3 w-20 text-center">Qty</th>
              <th className="py-2 px-3 w-28 text-right">Unit Price</th>
              <th className="py-2 px-3 w-28 text-right">Total</th>
              <th className="py-2 px-3 w-12 text-center"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E4E7]">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-[#FAFAFA]/50">
                <td className="py-2 px-3 text-[#09090B] font-medium">{item.description}</td>
                <td className="py-2 px-3 text-center font-mono text-[#71717A]">{item.quantity}</td>
                <td className="py-2 px-3 text-right font-mono text-[#09090B]">
                  {symbol}
                  {item.unitPrice.toLocaleString()}
                </td>
                <td className="py-2 px-3 text-right font-mono font-bold text-[#6D28D9]">
                  {symbol}
                  {(item.quantity * item.unitPrice).toLocaleString()}
                </td>
                <td className="py-2 px-3 text-center">
                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    className="text-[#71717A] hover:text-red-600 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-start">
        <button
          type="button"
          onClick={handleAddItem}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#6D28D9] bg-[#F5F3FF] hover:bg-[#DDD6FE] border border-[#DDD6FE] rounded-lg transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Custom Line Item</span>
        </button>
      </div>

      {/* Summary Math */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#E4E4E7]">
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[#71717A]">Discount Rate (%):</span>
            <input
              type="number"
              min={0}
              max={50}
              value={discountPercent}
              onChange={(e) => setDiscountPercent(Number(e.target.value))}
              className="w-16 p-1 text-right text-xs bg-[#FAFAFA] border border-[#E4E4E7] rounded font-mono"
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#71717A]">Tax / VAT (%):</span>
            <input
              type="number"
              min={0}
              max={30}
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value))}
              className="w-16 p-1 text-right text-xs bg-[#FAFAFA] border border-[#E4E4E7] rounded font-mono"
            />
          </div>
        </div>

        <div className="space-y-1.5 text-xs text-right">
          <div className="flex justify-between text-[#71717A]">
            <span>Subtotal:</span>
            <span className="font-mono">
              {symbol}
              {subtotal.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-[#71717A]">
            <span>Discount ({discountPercent}%):</span>
            <span className="font-mono text-emerald-600">
              -{symbol}
              {discountAmount.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-[#71717A]">
            <span>Tax ({taxRate}%):</span>
            <span className="font-mono">
              +{symbol}
              {taxAmount.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between pt-2 border-t border-[#E4E4E7] text-sm font-bold text-[#09090B]">
            <span>Grand Total:</span>
            <span className="font-mono text-[#6D28D9]">
              {symbol}
              {grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E4E4E7]">
        <span className="text-[11px] text-[#71717A]">One-click export directly to client invoice or PDF</span>
        <button
          type="button"
          onClick={handleExportSim}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#6D28D9] hover:bg-[#5B21B6] rounded-lg transition-colors"
        >
          {exported ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Download className="w-3.5 h-3.5" />}
          <span>{exported ? 'PDF Generated Locally!' : 'Simulate PDF Export'}</span>
        </button>
      </div>
    </div>
  );
};
