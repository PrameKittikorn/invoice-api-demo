import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateTotals } from "../src/billing/total";
import { findInvoice } from "../src/invoices/repository";

test("applies the discount before VAT", () => {
  const totals = calculateTotals(findInvoice("acme", "INV-001")!);
  assert.deepEqual(totals, { subtotal: 100000, discount: 10000, vat: 6300, total: 96300 });
});

test("never discounts more than the subtotal", () => {
  const invoice = { ...findInvoice("acme", "INV-001")!, discount: 999999 };
  assert.equal(calculateTotals(invoice).total, 0);
});

test("clamps negative discounts to zero", () => {
  const invoice = { ...findInvoice("acme", "INV-001")!, discount: -10000 };
  assert.deepEqual(calculateTotals(invoice), { subtotal: 100000, discount: 0, vat: 7000, total: 107000 });
});
