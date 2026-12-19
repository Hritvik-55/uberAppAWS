# Learning log

## Pick up here

**Where we are:** Phases 0–8 done (functionality only). Rider: request-ride (polling), profile, my-rides. Driver: `driver/service/driver-service.ts`, `driver-home` (profile line, earnings `computed`, current ride as `linkedSignal` from the newest ride, accept → OTP boxes with `shared/directive/auto-advance` → start → end → rate, cancel through `shared/confirm-dialog` with `filter` + `switchMap`), `driver-rides`. Both history pages use `shared/component/rides-table` (`input.required` + outputs). Backend: `ratingGiven` on both sides' `getMyRides` (tutor-written on request). **Next: Phase 9** (Leaflet map picker).

**Plan for 2026-12-19 (Saturday, learner wants to finish the app):** afternoon start. Order: short quiz → Phase 9 (learner writes it, tutor guides) → polish pass (tutor implements, explaining each change) → Phase 10 picks only if time is left (`/auth/logout` + cookie max age first). Phase 11 (deploy to Google Cloud, free tier) added 2026-12-19: its own session after the app is finished. Keep the quiz short to leave time.

**Open the next session with:**
1. Quiz: async order (wrong 3 times; try the console.log A/B experiment); `switchMap` vs `map` (now used it in the dialog: when does the function return an Observable?); `httpResource` vs `HttpClient` (read vs act); `effect` vs `computed`/`linkedSignal`; directive vs component; why both UI and backend checks.

**Next steps:** Phase 9. Loose ends: `routerLinkActiveOptions: {exact: true}` on `/driver` and `/rider` links; unused imports and `columns` in `driver-rides.ts` and `my-rides.ts`; earnings line has no label; `cancelRide` status error message still says "does not own"; refresh cookie has no max age; `getMyProfile()` unused in `RiderService`; `startpolling` → `startPolling`; unused imports in `signup.ts`, `shell.ts`; CLI specs for confirm-dialog etc. will fail (no providers) until the polish pass.

**Polish pass (decided 2026-12-17): the TUTOR implements it**, not the learner. Explain each item as it is done (what changed, why, which Angular feature), in small steps the learner can follow and ask about. Covers: theming + brand font + reduced-motion rule, card component + theme service, UI/motion from Phases 3 and 5–9, status chip and ride timeline, Signal Forms comparison, the deferred tests. Do it after Phase 9. Pace estimate given: Phases 7–9 ~4–5 sessions (~Dec 21–22), polish ~3–5 more (~Dec 26–28).

**How to start a session:**
- Backend: run from IntelliJ (local run config; env vars live there). Check `http://localhost:8080/swagger-ui/index.html`.
- Frontend: in **PowerShell**, `cd uber-angular; ng serve` → `http://localhost:4200`. Tests: `ng test --watch=false` (Vitest). (`ng`/`node` are broken in Git Bash by a global npm package `node@22.10.0`; `npm uninstall -g node` fixes that.)
- Acting as the "other side": `docs/ride.http` (VS Code REST Client). Test users `rider@test.com`, `driver@test.com`, `admin@test.com`, password `secret123` (user ids 6/7/8; driver id 1). Start at step 7 "Log in". Extra riders from Phase 2 tests: `test1@test.com` (id 9), `test4@test.com` (id 10), password `secret123`.

**Deferred by the learner (remind them):**
- Global `prefers-reduced-motion` rule in `styles.scss`: needed before Phase 3 "UI and motion".
- Brand font (index.html link + `typography:` in `mat.theme`): do with Phase 5 theming.
- Angular DevTools extension: install not confirmed.
- Testing (from 2026-12-16 the learner wants functionality first): Phase 3 step C `Auth.login` test skipped, along with the test tasks in later phases until they ask. The step C lesson (HttpTestingController, `expectOne`/`flush`, clearing localStorage) was given once.
- Phase 3 Signal Forms comparison and step D UI and motion: skipped for the same reason. Pick these up in a polish pass, together with the font and the reduced-motion rule.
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
- Async order (quiz 2026-12-16): didn't see that code after `.subscribe(...)` runs *before* the response arrives, so the token isn't saved yet. Matters for every `subscribe` from now on.
- `localStorage` scope (quiz 2026-12-16): answered "cached"; it's per origin (protocol + host + port), so apps on the same port share it.
- HttpOnly cookie (Phase 3 check): answered "CSRF"; it protects against XSS (JS can't read it). Cookies are the CSRF *risk*, handled by SameSite.
- Interceptor order (Phase 4 check): thought "api = responses, auth = requests". Both see both; the first in the list is outermost, so the later one sees the response first. Ask again.
- Interceptor before/after `next` (Phase 3 check): knew "set the header", not "before = request going out, after (in pipe) = response coming back".
- RxJS composition (2026-12-17): learner said they couldn't have written the refresh interceptor without the skeleton. Taught the method: write the story in plain English → translate with the 5-operator table (`map` change, `tap` side effect, `switchMap` then another request using the result, `catchError` if it fails, `throwError` pass it on) → order in the pipe = time. **Next session: have them rewrite the interceptor from only the 6-line story, no skeleton.** Practice answers: `switchMap` vs `map` partial (missed "the function returns an Observable, so `switchMap` subscribes to it"); missing `RETRIED` → said "throws", it's an infinite loop; `inject()` → said "should be available everywhere", reversed (only in the injection context, at the top). Ask all three again.
- Property vs event binding: knew the names; also needs "a property binding is re-evaluated on every render, so an action in it runs repeatedly".

**Commits:** `b87674c` refresh-token fix, `9f06cdb` remove Next.js frontend, `41bcec7` phase 0, `a4d76c0` phase 1, `08cd0ae` phase 2 models, `4b29570` phase 2, `b9276d8` phase 3 wip (all pushed 2026-12-15), `cf37ff8` phase 3, `de447b2` phase 4, `d3e4ee3` phase 5 (all pushed 2026-12-17).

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

## 2026-12-16: Session 3
- Recall quiz: binding names right but not the "re-evaluated every render" consequence; async order and `localStorage` origin scope missed (added to Shaky).
- Signup done: unreachable route (still a redirect), `markAllAsTouched` without `()`, navigated to `/signup`, auto-imported `email` again, then deleted the wrong imports (build broke). Links with `RouterLink` both ways. Duplicate email shows "User already exists with email …".
- html-validate false positives (attribute case in Angular templates): learner added `.htmlvalidate.json` with `attr-case` off. Real ones: `autocomplete` on password inputs.
- Puzzle "Bad credentials" → learner picked "keep the status in the interceptor error" (no reason given). Added `HttpError extends Error` with `status`; first defined but never thrown, then the `??` moved to the wrong argument, then `apiError.status` (string "UNAUTHORIZED") instead of `err.status` (number). Lesson: `err.error` is `any`, so TS can't catch it. Fixed; proxy confirms 401.
- Phase 3 check questions: singleton good (completed with "the component is destroyed on navigation"); interceptor order partial; HttpOnly answered CSRF (it's XSS). Phase 3 committed (functionality only; test, Signal Forms and UI deferred).
- `RouterLink` broke the CLI "should create" specs (no `ActivatedRoute`): tutor added `provideRouter([])` to both specs on request. `ng test` 6/6.

## 2026-12-17: Session 4
- Recall quiz: `err.status` vs `apiError.status` partial (thought the body has no status); async order wrong again, reversed (thought `next` runs early); HttpOnly answered CSRF again. Asked the learner to write 2 and 3 in `notes.md`. Repeat both next session.
- Phase 4: `refresh()` in `Auth`, first with `map(r => this.token)` (the signal, not its value), told to use `r.accessToken`.
- Phase 4 interceptor: given a skeleton with blanks (filled in correctly), plus the warning that `inject()` only works at the top of the function. First version had the refresh's `catchError` below `switchMap`, so a failing retry (404/500) would also log the user out; moved above. Taught "an operator only sees what comes from above it". Build + tests 6/6. Backend checked via proxy: garbled token gives 401, refresh with cookie gives a new token, without cookie 401, cookie path `/api/auth`. Browser test passed with a temporary "load my profile" button on Login (tutor added it on request, then removed it): garbled token → 401 → refresh 200 → 200; no cookie → 401 → refresh 401 → token removed. Gotcha found: editing Local Storage in DevTools doesn't change the signal (read once at startup), so reload after garbling. Also a 403 (no token sent) doesn't trigger refresh, which is correct.
- Phase 4 check questions: refresh without header good (completed with "the backend filter checks any Bearer, even on public routes"); reversed order wrong ("api is for responses, auth for requests"): both see both directions; reversed, api converts the 401 first and auth's `instanceof HttpErrorResponse` fails, so refresh never runs. Phase 4 committed (interceptor test and `shareReplay` stretch skipped).
- Phase 5 (functionality; theming, card, theme service, UI deferred to the polish pass): learner wrote `authGuard` and the `roleGuard(role)` factory in `core/guard.ts` with blanks-level hints (and the story method). Shell (`shared/shell`): first version had `@if rider / @else driver` (drivers also have RIDER, so the Driver link never showed) and no outlet, email or logout; fixed. Routes: leading `/` in child `path`s (runtime error), fixed. Stale CLI `guard-guard.spec.ts` broke `ng test` compile; learner deleted it. Explained the full router flow (match → redirect → guards parent-first → lazy load → nested outlets) with 6 scenarios; learner confirmed all 6 work in the browser. Lazy chunks confirmed in the build output. Learner fixed `shell.spec.ts` with `provideRouter([])` themselves; `ng test` 9/9.
- Phase 5 check questions: `UrlTree` vs `navigate` good (one clean navigation vs starting a second one mid-navigation); lazy loading good (completed with "smaller first download; riders never fetch driver code"). Phase 5 committed.

## 2026-12-17: Session 5
- Phase 6 step A `RiderService`: class named `Service` (clashed with the decorator), `type` inside the class, `{ params: dto }` as the POST body, `cancelRide` id as a query param, then `rideId: RideDTO`; generics vs return types mixed up 3 times (`post<number>`, `RatingDTO` instead of `DriverDTO`, `RideDTO` instead of `Page<RideDTO>`); spaces in a URL. Taught: `@PathVariable` → template string, `@RequestParam` → `params`, `@RequestBody` → 2nd arg; "going in vs coming back" (Java parameters vs `ResponseEntity<X>`).
- Step B `PointInput`: `input()`/`output()`; array emitted instead of a `PointDTO`, `[lat, lng]` order, `const` missing, `''` start values, literal type `'Point'` (thought it needed an import). Tutor wrote the remaining validation errors in the HTML on request and switched `type="text"` → `number`. Asked about the DOM `input` event vs `input()`.
- Step C `RequestRide`: `number[]` with `[0,0]` instead of `PointDTO | null`, `request` as boolean, `set(this.request())` instead of `set(r)`, `e.messaage` (any-typed, no compile error), `saving` not reset on error. Learner found in testing that one field was enough to enable the button: `emit(null)` added without `return`, so it also emitted `[null, lat]`. Lesson: `!` silenced the check. Flow of input/output explained step by step (learner found it jumbled); "both tags set pickup" question answered right (dropoff stays null).
- Step D polling: filled a blanks skeleton from the story (`timer` → `switchMap` → `map` → `filter` → `takeWhile(…, true)` → `takeUntilDestroyed(destroyRef)`); first draft had `page[0]`, `new Date()` alone, no `map` import, no subscribe. Tested end-to-end with `ride.http` as driver. Found in testing: lat/lng typed into swapped boxes → fare 0 (validation can't catch it); Request button enabled while waiting → double click made 2 pollers (request 9 polls forever, correctly filtered); first fix used `ride()` instead of `request()`. Confused request id vs ride id (9 vs 5). Driver token expired in `.http` → resend step 8.
- D2: Cancel (template forgot the arg), pipe (switch without `return`, labels = codes, `default` hiding bugs; exhaustive switch needs no default), New Ride reset (reset `saving` instead of `ride`). Full loop incl. cancel works.
- 2026-12-18 warm-up: learner asked to drop the interceptor rewrite exercise (the issue was visualizing, not writing) → gave timeline diagrams of both refresh scenarios + the nested-pipes picture. Asked why `HttpContextToken` for RETRIED (per-request, never sent, survives clone; a shared variable breaks with concurrent requests). Quiz: HttpOnly = XSS ✅ (finally); leaks ✅ (said "destroyed", it's "completes"); `switchMap` vs `map` partial again ("works on response from above"; the point is the function returns an Observable); `inject()` partial ("top of class or method"; not inside methods you call); **async order wrong a 3rd time** (said `next` runs before the next line), suggested a `console.log` A/B experiment (not done).
- Phase 6 check: `toSignal` good (completed: subscribes + unsubscribes, needs injection context so not for polling started in a method; AsyncPipe = template-only older way); cleanup good (completed: `takeUntilDestroyed` is an operator listening to DestroyRef, not a hook); pipe good (+ reuse). Phase 6 committed.

## 2026-12-18: Session 6
- Phase 7 profile: `httpResource` template right first time. Redirect to login on first Profile click: a refresh failed; learner said they had been on another account, logging in as rider worked (cause not confirmed). Guards explained again (two doors, factory's two arrows).
- `getRidesResource`: passed numbers instead of signals, return type `Page<RideDTO>`. `MyRides`: `pageSize` 0, `onPage` set only the size, missing header/data rows, `matHeaderRowDef` on the data row, wrong field names in `any`-typed cells, actions placed in the status column, `'COMPLETED'` instead of `'ENDED'`. Found `mat-table` hard to read → column recipes + assembly picture.
- Learner noticed the rating vanishing on page change; chose the backend fix. Learner had already added the missing ownership check to `RiderServiceImpl.cancelRide`.
- Phase 7 check: `httpResource` partial (only subscribe/unsubscribe); `linkedSignal` right idea. Committed; `ng test` not run (tests deferred).

## 2026-12-18/19: Session 6 (cont.) — Phase 8 in one night
- Tutor wrote `DriverService` on request (fixed `/api/driver` → `/api/drivers`). Asked why actions aren't `httpResource` (read vs act; it fires on creation).
- `DriverHome`: `linkedSignal` first used ONGOING|ENDED (should be CONFIRMED|ONGOING); `MatAnchor` auto-import instead of `MatButtonModule`; cancel left the driver stuck on a CANCELLED ride. Full ride tested in two windows (normal + incognito). Committed `35d7dd8`.
- Dialog right first time; replaced nested subscribe with `filter` + `switchMap` (stray `\` fixed). Earnings: missing `0.7`, no template line, no `reload()` after end. Directive: first `onInput` was a discarded ternary (expression vs statement again); wrote `onBackspace` alone. Committed `e74fef4`.
- `RidesTable`: `input.required` without `()`, missing `DatePipe`, empty `(selectionChange)`, then table copied not moved. Asked "where is the event created?" (declare with `output()`, fire with `.emit`). `DriverRides` right first time. Learner spotted driver ratings missing → tutor added `ratingGiven` to the driver's `getMyRides` on request.
- Phase 8 check: UI vs backend checks ✅ (after rephrasing); `effect` partial (said "updates automatically"; taught when it's wrong); directive nearly (said "on top of a component" → existing element, no template).
- **Session 6 timing (from message timestamps):** 19:37 → 00:42 = 5 h 05 min span, about 4¾ h actually working (no gap over 30 min; long gaps were coding). Warm-up 10 min, Phase 7 2 h 17 min (19:47–22:04), Phase 8 2 h 34 min (22:05–00:39). Plus a few minutes at 11:00 for the Observable-leak question. Pace up from Session 5 (Phase 6 alone took ~3½ h): two phases in one evening, more steps right first time.
