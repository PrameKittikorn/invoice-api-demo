import type { Invoice } from "../invoices/invoice";

const VAT_PERCENT = 7;

export interface Totals {
  subtotal: number;
  discount: number;
  vat: number;
  total: number;
}

/** All amounts are in satang. */
export function calculateTotals(invoice: Invoice): Totals {
  const subtotal = invoice.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  let discount = invoice.discount;
  if (subtotal > 100000) discount += Math.round(subtotal * 0.05);
  discount = Math.min(discount, subtotal);
  const taxableAmount = subtotal - discount;
  const vat = Math.round((taxableAmount * VAT_PERCENT) / 100);
  return { subtotal, discount, vat, total: taxableAmount + vat };
}
