# Learning log

## 2026-12-14: Session 1

**Reached:** Phases 0 and 1 done. Phase 2 in progress: concepts taught, `core/models.ts` written (by the tutor, on request), interceptor not started.

**Pick up here (Phase 2):**
1. `ng g interceptor core/api` → write `apiInterceptor`: `map` unwraps `body.data` on an `HttpResponse` (check `'data' in body`), `catchError` turns an `HttpErrorResponse` into `new Error(error.error?.apiError?.message ?? 'Something went wrong')`.
2. Register it in `app.config.ts`: `provideHttpClient(withInterceptors([apiInterceptor]))`.
3. Temporary test calls in `App`: sign up a new email (plain `UserDTO` logged), same email again ("User already exists…"), `GET /api/rider/getMyProfile` without a token ("Something went wrong").
4. Phase 2 check-your-understanding questions, delete test calls, commit.

**How to start a session:**
- Backend: run from IntelliJ (local run config; env vars live there). Check `http://localhost:8080/swagger-ui/index.html`.
- Frontend: in **PowerShell**, `cd uber-angular; ng serve` → `http://localhost:4200`. (`ng`/`node` are broken in Git Bash by a global npm package `node@22.10.0`; `npm uninstall -g node` fixes that.)
- Acting as the "other side": `docs/ride.http` (VS Code REST Client). Test users `rider@test.com`, `driver@test.com`, `admin@test.com`, password `secret123` (user ids 6/7/8; driver id 1). Start at step 7 "Log in".

**Commits:** `b87674c` refresh-token fix, `9f06cdb` remove Next.js frontend, `41bcec7` phase 0, `a4d76c0` phase 1.

**What happened:**
- Phase 0: backend running, Swagger unlocked. Learner fixed Bug 1 (private `@Secured` controller methods → public). Tutor fixed Bug 6 (DEBIT wallet transactions never saved) and Bug 4 (null ratings in averages) and wrote `docs/ride.http`, on request. Full CASH + WALLET ride verified, including DEBIT rows and rating with an unrated ride pending.
- Phase 1: Angular 22.3 + Material 22.3 app in `uber-angular/`, dev proxy `/api` → 8080 verified, signal/computed counter done and removed.
- Backend quirks noticed: WALLET payment lets the rider balance go negative (no balance check); a GET to a POST-only endpoint returns 500 instead of 405. Neither blocks anything.

**Deferred by the learner (remind them):**
- Global `prefers-reduced-motion` rule in `styles.scss`: needed before Phase 3 "UI and motion".
- Brand font (index.html link + `typography:` in `mat.theme`): do with Phase 5 theming.
- Angular DevTools extension: install not confirmed.

**Solid:** writing a signal with `update`; `signal` vs `computed` (after correction).

**Shaky (revisit when they come up):**
- Spring proxies: knew `private` skips the role check, not that the proxy's own fields are null.
- 401 vs 403 in *this* backend: no token → 403 empty body; expired token → 401 (refresh only on this); wrong role → 403 with apiError. Matters in Phases 2 and 4.
- JPA `mappedBy` without cascade: knew "not saved", not why.
- Proxy *why*: same origin so no CORS; `/api` keeps app routes like `/rider` from going to Spring on reload.
- Zoneless *why*: signals notify Angular which views to re-render; plain fields notify nobody. Matters in Phase 2 (`subscribe` results must go into a signal).
