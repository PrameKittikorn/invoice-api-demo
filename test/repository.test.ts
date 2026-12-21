import assert from "node:assert/strict";
import { test } from "node:test";
import { findInvoice, listInvoices, searchInvoicesByCustomer } from "../src/invoices/repository";

test("keeps tenants separate", () => {
  assert.equal(findInvoice("acme", "INV-001")?.customer, "Somchai");
  assert.equal(findInvoice("globex", "INV-001")?.customer, "Suda");
  assert.equal(findInvoice("other", "INV-001"), undefined);
});

test("lists only the tenant's own invoices", () => {
  assert.deepEqual(listInvoices("acme").map((i) => i.customer), ["Somchai"]);
  assert.deepEqual(listInvoices("other"), []);
});

test("searches invoices by customer name", () => {
  assert.deepEqual(searchInvoicesByCustomer("som").map((i) => i.id), ["INV-001"]);
});
