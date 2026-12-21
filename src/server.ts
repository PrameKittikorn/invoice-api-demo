import { createServer } from "node:http";
import { calculateTotals } from "./billing/total";
import { findInvoice, listInvoices } from "./invoices/repository";
import { renderReceipt } from "./receipts/receipt";

// Demo only: there is no authentication, so run it locally.
const server = createServer((req, res) => {
  const list = req.url?.match(/^\/tenants\/([\w-]+)\/invoices$/);
  if (list) {
    const body = listInvoices(list[1]).map((i) => ({
      id: i.id,
      customer: i.customer,
      status: i.status,
      total: calculateTotals(i).total,
    }));
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(body));
    return;
  }
  const match = req.url?.match(/^\/tenants\/([\w-]+)\/invoices\/([\w-]+)\/receipt$/);
  const invoice = match ? findInvoice(match[1], match[2]) : undefined;
  res.writeHead(invoice ? 200 : 404, { "content-type": "text/plain; charset=utf-8" });
  res.end(invoice ? renderReceipt(invoice) : "Invoice not found");
});

server.listen(3000, "127.0.0.1", () => console.log("http://127.0.0.1:3000"));
