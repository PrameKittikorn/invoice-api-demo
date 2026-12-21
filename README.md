# invoice-api-demo

A small multi-tenant invoice API written in TypeScript.

| Folder | Contents |
| --- | --- |
| `src/invoices` | Invoice data, separated by tenant |
| `src/billing` | Money calculations (amounts in satang) |
| `src/receipts` | Receipt rendering |
| `migrations` | Database schema (the demo keeps data in memory) |
| `test` | Tests, run by CI on every pull request |

```
npm ci
npm test
```

See [docs/getting-started.md](docs/getting-started.md) to run the server locally.
