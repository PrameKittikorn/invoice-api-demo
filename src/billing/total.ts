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
  // Customers who pay within 7 days get an extra 5% off.
  if (invoice.paidEarly) discount += Math.round(subtotal * 0.05);
  discount = Math.max(0, Math.min(discount, subtotal));
  const vat = Math.round(((subtotal - discount) * VAT_PERCENT) / 100);
  return { subtotal, discount, vat, total: subtotal - discount + vat };
}
