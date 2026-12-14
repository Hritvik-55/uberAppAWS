# Learning log

## 2026-12-14: Session 1

- **Phase / step:** Phase 0, step 1 (start the backend).
- **Environment:** Node 22.23.5, Angular CLI on PATH, JDK 22 in `~/.jdks`, PostgreSQL 16 running on 5432, PostGIS files installed. Backend env vars are not set in the shell (IntelliJ `workspace.xml` mentions them).
- **Solid:** -
- **Shaky:** Spring proxies (knew the role check is skipped, not that the proxy has no injected fields); 401 vs 403 in this backend (gave definitions only, not the three cases); JPA `mappedBy` without cascade (knew "not saved", not why).
- **Done:** backend runs, Swagger unlocked.
- **Done:** test users rider/driver/admin@test.com (ids 6/7/8, password secret123), driver id 1. Bug 1 fixed by learner (controller methods public). Full CASH + WALLET ride passes (rides 1, 2); ratings save.
- **Done (by tutor, on request):** Bug 6 fix (save DEBIT via walletTransactionService), Bug 4 fix (filter null ratings), full `docs/ride.http`. Compiles; not yet verified on a restarted backend.
- **Verified:** after restart, CASH ride writes DEBIT 18.62 (driver), WALLET ride writes DEBIT 62.06 (rider) + CREDIT 43.44 (driver); rating ride 4 with ride 3 unrated works; averages correct (driver 4.75, rider 4.50). Phase 0 Done-when met.
- **Next step:** answer Phase 0 check-your-understanding questions, commit Phase 0, start Phase 1.
