# Learning log

## 2026-12-14: Session 1

- **Phase / step:** Phases 0 and 1 done. Phase 2 started: concepts taught, tasks handed over.
- **Environment:** Node 22.23.5, Angular CLI on PATH, JDK 22 in `~/.jdks`, PostgreSQL 16 running on 5432, PostGIS files installed. Backend env vars are not set in the shell (IntelliJ `workspace.xml` mentions them).
- **Solid:** -
- **Shaky:** Spring proxies (knew the role check is skipped, not that the proxy has no injected fields); 401 vs 403 in this backend (gave definitions only, not the three cases); JPA `mappedBy` without cascade (knew "not saved", not why).
- **Done:** backend runs, Swagger unlocked.
- **Done:** test users rider/driver/admin@test.com (ids 6/7/8, password secret123), driver id 1. Bug 1 fixed by learner (controller methods public). Full CASH + WALLET ride passes (rides 1, 2); ratings save.
- **Done (by tutor, on request):** Bug 6 fix (save DEBIT via walletTransactionService), Bug 4 fix (filter null ratings), full `docs/ride.http`. Compiles; not yet verified on a restarted backend.
- **Verified:** after restart, CASH ride writes DEBIT 18.62 (driver), WALLET ride writes DEBIT 62.06 (rider) + CREDIT 43.44 (driver); rating ride 4 with ride 3 unrated works; averages correct (driver 4.75, rider 4.50). Phase 0 Done-when met.
- **Environment note:** global CLI is 20.2.2 (latest 22.3.1). A global npm package `node@22.10.0` breaks `node`/`ng` in Git Bash; PowerShell works.
- **Phase 1 check 1:** Angular 22.3 app + Material OK, builds. Missing: proxy.conf.json, font (still Roboto), empty reduced-motion rule. Counter: handleClick only reads the computed; computed is +1 not ×2; button has no label, no MatButtonModule; values not shown.
- **Shaky:** signal vs computed (tried to change state by reading a computed).
- **Phase 1 check 2:** Material button, ×2 computed and template display fixed; build clean. handleClick still only reads the computed (second hint given: docs + partial snippet). Font, reduced motion, proxy still not started.
- **Deferred by learner:** font (Phase 1) and global reduced-motion rule (Phase 1). Must be done before Phase 3 "UI and motion" (reduced motion) and Phase 5 theming (font).
- **Phase 1 check 3:** proxy.conf.json created (first as .js, explained why that fails). angular.json points at `proxy.config.json` (typo), so ng serve is not running. Counter still `signal(1)` + `c * 2`.
- **Phase 1 check 4:** proxy verified (GET /api/auth/login through 4200 returns Spring JSON). Counter still `signal(1)` + `c * 2`.
- **Phase 1 check 5:** counter correct (signal(0), update +1, computed ×2). Questions not answered yet.
- **Phase 1 answers:** signal vs computed OK. Proxy: knew the mechanism, not why (same origin; /api avoids clash with app routes on reload). Zoneless: knew set/update, not that signals notify Angular which views to re-render.
- **Phase 1 done** (font + reduced motion deferred, DevTools install unconfirmed).
- **Next step:** Phase 2 tasks: models.ts, apiInterceptor, register it, temporary test calls.
