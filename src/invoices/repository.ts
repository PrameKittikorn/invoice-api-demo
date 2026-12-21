import type { Invoice } from "./invoice";

const invoices: Invoice[] = [
  {
    id: "INV-001",
    tenantId: "acme",
    customer: "Somchai",
    items: [{ description: "Hosting", quantity: 2, unitPrice: 50000 }],
    discount: 10000,
    status: "paid",
    isPaid: true,
  },
  {
    id: "INV-001",
    tenantId: "globex",
    customer: "Suda",
    items: [{ description: "Support", quantity: 1, unitPrice: 120000 }],
    discount: 0,
    status: "unpaid",
    isPaid: false,
  },
];

export function findInvoice(tenantId: string, id: string): Invoice | undefined {
  return invoices.find((i) => i.tenantId === tenantId && i.id === id);
}

export function listInvoices(tenantId: string): Invoice[] {
  return invoices.filter((i) => i.tenantId === tenantId);
}

/** Invoices whose customer name contains the search text, for the support search box. */
export function searchInvoicesByCustomer(text: string): Invoice[] {
  const q = text.toLowerCase();
  return invoices.filter((i) => i.customer.toLowerCase().includes(q));
}
