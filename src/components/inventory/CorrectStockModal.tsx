'use client';

import { useState } from 'react';
import { InventoryItem } from '@/types';
import { formatChange, parseCount } from '@/lib/stock-correction';
import { formatUnit } from '@/lib/utils';

interface Props {
  item: InventoryItem;
  isSaving: boolean;
  onSubmit: (quantity: number, reason: string) => void;
  onCancel: () => void;
}

const inputClass =
  'w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary';

export default function CorrectStockModal({ item, isSaving, onSubmit, onCancel }: Props) {
  // A plain input: NumericInput blanks a zero, and zero is a valid count.
  const [count, setCount] = useState('');
  const [reason, setReason] = useState('');

  const quantity = parseCount(count);
  const unchanged = quantity === item.quantity;
  const canSave = quantity !== null && !unchanged && reason.trim().length >= 3 && !isSaving;

  return (
    <div className="fixed inset-0 bg-black/45 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="correct-stock-title"
        className="bg-card rounded-2xl border border-border p-7 w-full max-w-md max-h-[90vh] overflow-y-auto shadow-xl space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (canSave) onSubmit(quantity, reason.trim());
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && !isSaving) onCancel();
        }}
      >
        <div>
          <h2 id="correct-stock-title" className="text-[17px] font-bold">Correct stock</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {item.productName} ({item.variant})
          </p>
        </div>

        <p className="text-sm">
          The app shows <span className="font-semibold">{formatUnit(item.quantity, item.unit)}</span>
        </p>

        <div className="space-y-1">
          <label htmlFor="correct-stock-count" className="text-sm font-medium">
            How many did you count?
          </label>
          <input
            id="correct-stock-count"
            autoFocus
            inputMode="decimal"
            autoComplete="off"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            aria-describedby="correct-stock-hint"
            className={inputClass}
          />
          <p id="correct-stock-hint" aria-live="polite" className="text-xs text-muted-foreground min-h-4">
            {count.trim() === ''
              ? 'Enter the full amount on the shelf, not the difference'
              : quantity === null
                ? 'Enter a number, with up to 3 decimal places'
                : unchanged
                  ? 'This is the same as the current stock'
                  : `Stock will change by ${formatChange(item.quantity, quantity)}`}
          </p>
        </div>

        <div className="space-y-1">
          <label htmlFor="correct-stock-reason" className="text-sm font-medium">Reason</label>
          <textarea
            id="correct-stock-reason"
            rows={3}
            maxLength={300}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="For example: 2 bags damaged by water"
            className={inputClass}
          />
          <p className="text-xs text-muted-foreground">Saved in the activity log with your name</p>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            className="px-4 py-2 rounded-md border text-sm hover:bg-muted disabled:opacity-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canSave}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            {isSaving ? 'Saving...' : 'Correct stock'}
          </button>
        </div>
      </form>
    </div>
  );
}
