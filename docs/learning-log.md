# Learning log

## Pick up here

**Where we are:** Phases 0–2 done. Phase 3 (nothing committed yet):
- Step A done: `Auth` service in `core/service/auth.ts` (class is `Auth`, method `signUp`), `authInterceptor` in `core/service/interceptor/auth-interceptor.ts`, `SignUpDTO` added to models. Backend `JwtService` now emits `roles` as a JSON array (learner's change; commit with Phase 3).
- Step B, Login done and working: `auth/login` with a reactive form, `mat-error`s, `saving` signal, snackbar with Close + 4s, role-based navigate. A real login as `driver@test.com` saved `accessToken` and navigated to `/driver` (NG04002 is expected: placeholder page skipped).
- Routes: `login`, `signup` (still a redirect to `login`), `''` → `login`. `app.html` has `<router-outlet>`.
- `auth/signup` component generated but empty.

**Open the next session with the recall quiz** (answered from memory):
1. `[disabled]="login()"` vs `(ngSubmit)="login()"`: what's the difference, and what went wrong with the first?
2. Why must `hasRole('DRIVER')` be checked inside `next` and not right after calling `auth.login(...)`?
3. Why does `localStorage` on `localhost:4200` contain keys from other projects?

**Next steps (Phase 3):**
1. Signup component: `name`/`email`/`password` with `mat-error`s; `auth.signUp(form.getRawValue())`; `next` → snackbar "Account created" + navigate `/login`; `error` → reset `saving` + snackbar. Point the `signup` route at it. `routerLink` links between Login and Signup (import `RouterLink`). Test duplicate email shows the backend's "already exists" message.
2. Puzzle still open: a wrong password shows "Bad credentials" (backend 401 body), but the plan wants "Invalid email or password". The component only gets a plain `Error`, so it can't see the 401. Learner to propose where to fix it.
3. Small tidy-up offered: `const { email, password } = this.form.getRawValue();` in Login.
4. Step C: `Auth.login` unit test with `HttpTestingController`.
5. Signal Forms comparison (if stable), then step D UI and motion. Before UI and motion: write the deferred global reduced-motion rule.
6. Commit Phase 3 (include the backend `JwtService` change).

**How to start a session:**
- Backend: run from IntelliJ (local run config; env vars live there). Check `http://localhost:8080/swagger-ui/index.html`.
- Frontend: in **PowerShell**, `cd uber-angular; ng serve` → `http://localhost:4200`. Tests: `ng test --watch=false` (Vitest). (`ng`/`node` are broken in Git Bash by a global npm package `node@22.10.0`; `npm uninstall -g node` fixes that.)
- Acting as the "other side": `docs/ride.http` (VS Code REST Client). Test users `rider@test.com`, `driver@test.com`, `admin@test.com`, password `secret123` (user ids 6/7/8; driver id 1). Start at step 7 "Log in". Extra riders from Phase 2 tests: `test1@test.com` (id 9), `test4@test.com` (id 10), password `secret123`.

**Deferred by the learner (remind them):**
- Global `prefers-reduced-motion` rule in `styles.scss`: needed before Phase 3 "UI and motion".
- Brand font (index.html link + `typography:` in `mat.theme`): do with Phase 5 theming.
- Angular DevTools extension: install not confirmed.
- `/rider` and `/driver` placeholder page (Phase 3 step B): skipped. Login navigates there and logs NG04002 until Phase 5 adds the real pages. "Reload keeps you logged in" can't be seen until then.

**Learning habits agreed:** the learner keeps their own notes in `docs/notes.md`, written from memory; the tutor opens each session with the recall quiz above and rewrites it at the end of each session.

**Solid:** writing a signal with `update`; `signal` vs `computed` (after correction); cold Observables (`subscribe` sends the request, each subscribe sends a new one).

**Shaky (revisit when they come up):**
- 401 vs 403 in *this* backend: no token → 403 empty body; expired token → 401 (refresh only on this); wrong role → 403 with apiError. Matters in Phase 4.
- Why unwrap in the interceptor: "write once, every service gets plain DTOs", not just "requests pass through it".
- `err.message` (Angular's generic text) vs `err.error` (Spring's body).
- Proxy *why*: same origin so no CORS; `/api` keeps app routes like `/rider` from going to Spring on reload.
- Zoneless *why*: signals notify Angular which views to re-render; plain fields notify nobody. Matters in Phase 3 (`subscribe` results must go into a signal).
- Spring proxies: knew `private` skips the role check, not that the proxy's own fields are null.
- JPA `mappedBy` without cascade: knew "not saved", not why.

**Commits:** `b87674c` refresh-token fix, `9f06cdb` remove Next.js frontend, `41bcec7` phase 0, `a4d76c0` phase 1, `08cd0ae` phase 2 models, then the phase 2 commit.

---

## 2026-12-14: Session 1
- Phase 0: backend running, Swagger unlocked. Learner fixed Bug 1 (private `@Secured` controller methods → public; first attempt made `cancelRide` private too). Tutor fixed Bug 6 (DEBIT wallet transactions never saved) and Bug 4 (null ratings in averages) and wrote `docs/ride.http`, on request. Full CASH + WALLET ride verified, including DEBIT rows and rating with an unrated ride pending.
- Phase 1: Angular 22.3 + Material 22.3 app in `uber-angular/`. Proxy: first saved as `.js` (JSON in a JS file fails), then a `proxy.config.json` typo in angular.json; `/api` → 8080 verified. Counter needed several rounds (tried to change state by reading a `computed`). Font and reduced motion deferred.
- Phase 2: `core/models.ts` written by the tutor on request (boilerplate; wallet DTOs skipped until Phase 10).
- Backend quirks noticed: WALLET payment lets the rider balance go negative (no balance check); a GET to a POST-only endpoint returns 500 instead of 405. Neither blocks anything.

## 2026-12-15: Session 2
- Phase 2: the interceptor was explained from scratch (the learner was lost), with the `map` half given and the `catchError` half written by the learner. First attempt: missing comma between operators, `err.message` instead of `err.error?.apiError?.message`, not registered. Fixed. Verified in the browser: plain `UserDTO` on success, "Something went wrong" on the bare 403. The duplicate-email message wasn't pasted, but the same path is covered by the 403 case.
- Answers: subscribe/cold good; "why an interceptor" and "err.message vs err.error" partial (see Shaky).
- Tutor removed the test code and the stale CLI "should render title" test (the welcome page was removed in Phase 1); `ng test` green (2 tests).
- Phase 3 step A: learner wrote `Auth` and `authInterceptor` with hints. Mistakes on the way: decode steps out of order and missing `_`→`/`; `payload.id` instead of `sub` (taught DTO vs JWT claims, why `sub` is 3 letters); `Number` vs `number` in types; `return` inside a ternary (expression vs statement); `setToken` checked the old signal instead of the parameter and only set the signal in one branch; auto-imported `email` from `@angular/forms/signals` silently filled `{ email, password }`; `tap` read the token without saving it. Learner changed the backend to emit `roles` as an array. Tutor missed `SignupDTO` in models; learner added it. Verified: build + tests green, token has `roles: [RIDER, DRIVER]`, Bearer gives 200 and no header gives 403.
- Asked "why not subscribe in the service": explained services return Observables and components subscribe.
- Phase 3 step B (Login): route config crashed the router (`redirectTo` + `component` on one route; `''` redirect without `pathMatch: 'full'`); validators not in an array (2nd one landed in the async slot); `formControlName` without a `<form [formGroup]>` parent; `hasError('minLength')` instead of `'minlength'`; `[disabled]="login()"` (an action inside a property binding, so it would run on every render); `hasRole` before the request finished. All fixed. Asked whether `next` takes an argument and whether `tap` is needed in the component: explained `Observable<void>` gives `() =>`, and `tap` already ran in the service. Real login worked: token saved with an array `roles`, 10-minute `exp` (Phase 4 refresh). Learner skipped the `/rider` and `/driver` placeholder page.
- Step A check questions (why `authInterceptor` works before `next` and `apiInterceptor` after; why no token to `/auth/refresh`) were asked but not answered. Ask again before the Phase 3 commit.
- Session ended before Signup.
