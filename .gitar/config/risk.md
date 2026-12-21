# Risk rules

Rate a pull request as High risk if it changes any of these:
- tenant isolation: any invoice query that filters by `tenantId`
- database migrations in `migrations/`
- money calculations in `src/billing/`

Rate a pull request as Low risk if it only changes error message text or
documentation and does not change any logic.
