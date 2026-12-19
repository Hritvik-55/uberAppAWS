# Ride-Hailing Angular Frontend (uberApp backend): Learn-by-Building Plan

> **For the tutoring model (Sonnet or another):** This is a **teaching plan, not an implementation plan.** The learner writes the code. Your job is to teach one phase at a time, review what they write, and only move on when the phase's "Done when" checks pass. Read "How to tutor" before starting. Track progress by ticking the `- [ ]` boxes in this file and by updating `docs/learning-log.md`.

**Goal:** Build an Angular web app for the existing Spring Boot `uberApp` backend, with sign up, login, rider and driver dashboards, and the full ride lifecycle. It should have a **modern, animated UI** that looks like a current ride-hailing product, not a default Material demo. The learner should come out knowing modern Angular well, including signals, theming and motion.

**Architecture:** A single Angular app in `e:\uberApp\uber-angular\`, made of standalone components with feature folders (`auth/`, `rider/`, `driver/`). Shared state lives in signals inside services, HTTP goes through `HttpClient` with functional interceptors, and routes are protected by functional guards. Every API call uses an **`/api` prefix**. In development, the Angular dev-server proxy strips that prefix and forwards the call to the backend at `http://localhost:8080`. That keeps everything same-origin (no CORS setup), and the API paths can't clash with app routes such as `/rider`.

**Tech Stack:** Angular (latest stable; use whatever `npm i -g @angular/cli@latest` installs), TypeScript, Angular Material (Material 3), RxJS, Leaflet (map, Phase 9 only).

**Backend reference:** `uberApp/src/main/java/com/application/uberApp/` (controllers, `dto/`, `advices/`). Read these files whenever an API detail is unclear. The backend is the source of truth, not this plan.

## Global Constraints

- Use **standalone components only**: no `NgModule`s.
- **New apps are zoneless.** Any state that should re-render the view must be a signal (or come through the `async` pipe). Setting a plain field inside `setTimeout` or `subscribe` won't update the screen.
- Use **signals** for component and service state, and the **new control flow** (`@if`, `@for`, `@switch`), not `*ngIf`/`*ngFor`.
- Use **functional** interceptors and guards (`HttpInterceptorFn`, `CanActivateFn`), not class-based ones.
- Use **reactive forms** (typed `FormGroup`/`FormControl`) for forms. If the installed version marks **Signal Forms** as stable, the tutor shows them as a comparison in Phase 3.
- Use **`inject()`** for dependency injection, not constructor parameters.
- Generate files with **`ng generate`** and **keep the CLI's naming** (Angular 20+ drops suffixes: `ng g c auth/login` → `login.ts` exporting `Login`). The file tree below is a guide; if the installed CLI names a file differently, keep the CLI's name.
- Every HTTP call goes to **`/api/...`** (e.g. `/api/rider/getMyProfile`), never directly to `localhost:8080`.
- Use only **Angular Material** for UI components; don't mix in Bootstrap.
- Don't add new npm dependencies beyond Angular Material, Leaflet and `@types/leaflet` unless the learner asks.
- Use **angular.dev** as the reference for Angular APIs. If this plan and the installed Angular version disagree on an API, follow the installed version and tell the learner.
- Change the backend only in Phase 0 (to unblock the API) and in the Phase 10 backend extensions.
- Follow the **Design and motion direction** section. Every phase that adds UI includes its "UI and motion" tasks, done **after** the feature works.
- Use **Material 3 theming** (the `mat.theme` Sass mixin and `--mat-sys-*` CSS variables), not prebuilt M2 themes. Every color, radius and font comes from the theme or design tokens; no hard-coded hex values in components.
- For animations, check angular.dev for the installed version first. Recent Angular versions deprecate the `@angular/animations` package in favor of native CSS animations via `animate.enter` / `animate.leave`. Use whichever the installed version recommends, and don't add animation libraries (GSAP, Framer and similar) without asking.
- Every animation must respect `prefers-reduced-motion: reduce` (turn it off or shorten it).
- **Branding:** the learner picks an original app name and a simple logo mark (e.g. initials in a rounded square). Don't use Uber's name or logo in the UI.

## Why Angular Material (library decision)

- **Chosen: Angular Material.** It's built by the Angular team, so it uses the same patterns the learner is studying (CDK, reactive-forms integration, theming, accessibility). Its docs double as Angular examples.
- **Rejected: Bootstrap / ng-bootstrap.** It's fine, but mostly CSS, so it teaches less Angular.
- **Rejected: PrimeNG.** It has more components, but it's heavier, and it hides patterns the learner should first learn by hand.
- **Note:** "Material UI" (MUI) is a React library and is not used here; Angular Material is the Angular equivalent.

## Design and motion direction

The goal is the look of a current ride-hailing or fintech app: clean, map-first, confident, with small purposeful animations. The tutor teaches the *why* behind each choice, not just the CSS.

**Visual style**
- **Material 3 with a custom brand palette:** one brand primary color (pick something saturated, e.g. electric green or violet, so the generated tonal palette has range), generated with `ng generate @angular/material:theme-color`. The neutrals and surfaces come from the theme.
- **Light and dark mode:** `color-scheme: light dark` with the theme applied to both, a toggle in the toolbar, and the choice saved in `localStorage`. Default to the system preference.
- **Typography:** one modern sans font loaded from Google Fonts (e.g. Inter, Plus Jakarta Sans or Manrope). Large, bold headings ("Where to?") and a clear size scale via the M3 typography tokens.
- **Layout:** card-based, with large rounded corners (16–24px), generous spacing, and soft elevation instead of borders. Use a "bento" grid of cards on dashboards (CSS grid).
- **Map-first ride screen (Phase 9):** the map fills the screen, and the ride form sits in a floating rounded panel on top. On mobile it becomes a bottom sheet.
- **Mobile-first and responsive:** use CSS grid/flex plus the CDK `BreakpointObserver` where layout logic needs JS. Test at 375px width. Angular Material has **no bottom navigation component**; the learner builds one (Phase 5).
- **Status color language:** each `RideStatus` gets one consistent color and icon, used everywhere (chips, cards, timeline).
- **Loading and empty states:** skeleton loaders (shimmer placeholders) instead of bare spinners; friendly empty states with an icon and a call to action ("No rides yet. Book your first ride").

**Motion (every item must respect reduced-motion)**
- **Route transitions:** the router's `withViewTransitions()` (native View Transitions API) for smooth cross-fades and slides between pages.
- **Enter/leave animations:** cards, list rows and snackbars fade and slide in, staggered for lists.
- **Micro-interactions:** buttons press down slightly on click; inputs animate on focus; icons morph (e.g. the theme toggle sun ↔ moon).
- **Ride-state animations:** a pulsing "Finding your driver…" indicator while polling, an animated progress timeline (Requested → Confirmed → Ongoing → Ended), a satisfying checkmark animation when a ride ends, and the OTP digits revealed one by one.
- **Number animation:** the fare counts up to its value when shown.
- **Timing:** 150–300ms, ease-out for enter and ease-in for leave. Nothing slower than 400ms except the "searching" loop.

## How to tutor

1. **Don't create or edit files under `uber-angular/` or `uberApp/` unless the learner explicitly asks for that specific change.** Show code in the chat instead; the learner types it. Two exceptions: tick boxes in this plan, and update `docs/learning-log.md`. You may run commands (`ng build`, `ng test`, the backend) to check the learner's work.
2. **Start every session** by reading `docs/learning-log.md` (create it on the first session) and this plan. **End every session** by adding an entry: date, phase and step reached, concepts that are solid, concepts that are shaky, next step.
3. **Start each phase with the concepts.** Explain them in under 10 short paragraphs, with one small illustrative snippet each, not the learner's actual solution.
4. **Then hand over the phase's tasks.** Feature tasks first; "UI and motion" tasks only after the feature passes its checks. Give hints in steps: first a question, then a pointer to the docs, then a partial snippet. Give the full solution only if they ask for it or are stuck after two hints.
5. **Review the learner's code** against the phase's "Done when" checks, the Global Constraints, and Angular best practice. Point out one or two improvements at a time, not every possible nitpick.
6. **Ask the learner the 2–3 "Check your understanding" questions** before moving on, and correct any wrong answers.
7. **Suggest a commit** at the end of each phase (`git add uber-angular && git commit -m "phase N: ..."`).
8. If the learner wants to skip ahead, allow it, but name which earlier concept the new phase depends on.

## Backend facts the learner will hit (read before Phase 2)

Paths below are backend paths; the frontend calls them with the `/api` prefix (e.g. `/auth/login` → `/api/auth/login`).

| Fact | Consequence for the frontend |
|---|---|
| **Every** JSON response is wrapped by `GlobalResponseHandler` as `{ timeStamp, data, apiError }`. Errors are `{ timeStamp, apiError: { status, message, subErrors } }`, where `status` is a **string** like `"UNAUTHORIZED"` or `"NOT_FOUND"`. | Define `ApiResponse<T>` and unwrap `.data` in one place (Phase 2). Show `apiError.message` to users. |
| A request with **no token** to a protected route gets **403 with an empty body** (not 401, not wrapped). An **expired or invalid** token gets **401** with an `apiError`. A wrong role gets 403 with an `apiError`. | The error interceptor must tolerate an empty body. Token refresh triggers on 401 only. |
| Public routes are `/auth/**`. Everything else needs `Authorization: Bearer <accessToken>`. **But** the backend's JWT filter validates any Bearer header it receives, even on public routes, so an *expired* token sent to `/auth/refresh` gets a 401. `/auth/onBoardNewDriver` is under `/auth` yet requires an ADMIN token. | Attach the token to every request **except** `/api/auth/login`, `/api/auth/signUp` and `/api/auth/refresh` (Phase 3). |
| `POST /auth/login` returns `{ accessToken }` in the body and sets an **HttpOnly** cookie `refreshToken` (through the proxy its path becomes `/api/auth`). The access token expires after **10 minutes**. | Keep the access token in a signal and in `localStorage`. On a 401, call `POST /api/auth/refresh` (the cookie is sent automatically, same-origin), then retry (Phase 4). |
| Logging in with an unknown email returns a 401 whose message is an internal Spring error ("UserDetailsService returned null…"). | For any 401 from login, show "Invalid email or password" instead of the backend message. |
| The JWT payload has `sub` (user id), `email`, and `roles`, an array like `["RIDER","DRIVER"]` (changed 2026-12-15: `JwtService` no longer calls `.toString()`; tokens issued earlier still have the old string form). The payload is **base64url**-encoded. | Decode the middle segment: replace `-`→`+` and `_`→`/`, then `atob`, then `JSON.parse`. Check `roles.includes('DRIVER')`. No JWT library needed. |
| `POST /auth/signUp` always creates a **RIDER**. Becoming a driver needs `POST /auth/onBoardNewDriver/{userId}` by an **ADMIN**. Driver accounts keep the RIDER role too. | Phase 0 sets up an admin and a driver. |
| `data.sql` is **never loaded** into Postgres (`spring.sql.init.mode=always` isn't set), and its passwords aren't BCrypt anyway. | Create every user through sign-up. |
| A location is `{ "coordinates": [longitude, latitude], "type": "Point" }`. **Longitude comes first.** | Define `PointDTO`. Swapping lat/lng is the most likely bug here: the fare ends up wrong or OSRM errors. |
| The field names differ in case: `RideRequestDTO.pickUpLocation` but `RideDTO.pickupLocation`. | Copy the names exactly into `models.ts`. |
| `PaymentMethod` = `CASH` \| `WALLET`; `RideStatus` = `CONFIRMED` \| `ONGOING` \| `ENDED` \| `CANCELLED`; `RideRequestStatus` = `PENDING` \| `CONFIRMED` \| `CANCELLED`. | Model them as TypeScript string-literal union types. |
| Dates are `LocalDateTime` serialized as ISO strings **without a time zone** (e.g. `"2026-12-14T20:44:03.12"`). | Treat them as local time; `new Date(str)` and the `date` pipe do that. |
| `getMyRides` returns a Spring `Page`: `{ content: RideDTO[], totalElements, totalPages, number, size, ... }`, newest first. Query params are `pageOffset` (0-based) and `pageSize`. | Fits `mat-paginator` (Phase 7). |
| Fares come from the public OSRM demo server. If it's slow or down, `requestRide` returns a 500 "Error getting data from OSRM…". | Show that message and let the rider retry. |
| `RideDTO` includes the **OTP**, so the driver receives it too (from `acceptRide` and `getMyRides`). | Never display `ride.otp` on the driver side. Hiding it in the backend is a Phase 10 extension. |
| Missing endpoints: no way for a driver to list pending ride requests; no way for a rider to cancel a request that's still PENDING or to poll its status; no wallet endpoint; no endpoint to toggle driver availability; no logout endpoint. | The driver types a ride request ID to accept it. The rider polls `getMyRides`. No Cancel button while finding a driver. Earnings are computed client-side. All of these are Phase 10 backend extensions. |
| Ratings aren't range-checked by the backend. | The frontend allows only 1–5. |

---

## Target file structure (grows phase by phase)

Each component also gets the `.html`/`.scss` files the CLI generates. Names follow Angular 20+ CLI defaults; if the installed CLI differs, keep the CLI's names.

```
uber-angular/
  proxy.conf.json                    # Phase 1
  src/styles.scss                    # theme, fonts, reduced-motion   (Phase 1, 5)
  src/styles/_tokens.scss            # radius/spacing/motion tokens   (Phase 5)
  src/app/
    app.ts / app.config.ts           # root component; providers: router (+ view transitions), http + interceptors
    app.routes.ts                    # lazy routes + guards            (Phase 5)
    core/
      models.ts                      # DTO types + ApiResponse<T>      (Phase 2)
      api-interceptor.ts             # apiInterceptor                  (Phase 2)
      auth-service.ts                # AuthService                     (Phase 3)
      auth-interceptor.ts            # authInterceptor                 (Phase 3-4)
      auth-guard.ts                  # authGuard, roleGuard(role)      (Phase 5)
      theme-service.ts               # ThemeService                    (Phase 5)
    shared/
      shell/                         # Shell: toolbar, sidenav, bottom nav, <router-outlet>  (Phase 5)
      card/                          # Card with <ng-content> slots    (Phase 5)
      point-input/                   # PointInput: lat/lng input        (Phase 6)
      ride-status-chip/              # RideStatusChip                  (Phase 6)
      ride-timeline/                 # RideTimeline                    (Phase 6)
      ride-status-label-pipe.ts      # RideStatusLabelPipe             (Phase 6)
      rides-table/                   # RidesTable (shared rider/driver) (Phase 8)
      auto-advance.ts                # AutoAdvance directive (OTP boxes) (Phase 8)
      map-picker/                    # MapPicker (Leaflet)             (Phase 9)
    auth/
      login/                         # Login                           (Phase 3)
      signup/                        # Signup                          (Phase 3)
    rider/
      rider-service.ts               # RiderService                    (Phase 6)
      request-ride/                  # RequestRide                     (Phase 6)
      my-rides/                      # MyRides                         (Phase 7)
      rider-profile/                 # RiderProfile                    (Phase 7)
    driver/
      driver-service.ts              # DriverService                   (Phase 8)
      driver-dashboard/              # DriverDashboard                 (Phase 8)
      driver-rides/                  # DriverRides                     (Phase 8)
```

---

## Phase 0: Run and check the backend

**Why:** the UI can only be as good as the API under it. Running one whole ride by hand first shows which backend bugs block which screens, before any Angular is written.

- [x] Start Postgres with the PostGIS extension (`CREATE EXTENSION IF NOT EXISTS postgis;` in the app's database).
- [x] Set the environment variables the backend reads: `DB_HOST_URL`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET_KEY` (**at least 32 characters**; HS256 needs a 256-bit key), and `SMTP_EMAIL`, `SMTP_PASSWORD`, `SMTP_PORT` (email isn't used; dummy values such as `587` are fine).
- [x] Run with JDK 22: from `uberApp/`, `JAVA_HOME=~/.jdks/openjdk-22.0.1 ./mvnw spring-boot:run`. Check that the log shows `Started UberAppApplication` and that opening `http://localhost:8080/auth/login` in the browser returns JSON (an error is fine; only `/auth/**` is reachable without a token).
- [x] Unlock the API docs: add `"/swagger-ui/**"` and `"/v3/api-docs/**"` to `PUBLIC_ROUTES` in `WebSecurityConfig`, restart, and open `http://localhost:8080/swagger-ui/index.html`. Use it to read the request and response shapes. Swagger has no Bearer-token setup here, so authenticated calls go through the HTTP client below.
- [x] Write the ride as requests in an IntelliJ `.http` file (or Postman), in order:
  1. Sign up three users: rider, driver-to-be, admin.
  2. In Postgres: `INSERT INTO user_role (user_id, role) VALUES (<adminId>, 'ADMIN');`
  3. Log in as the admin, then `POST /auth/onBoardNewDriver/{driverUserId}` with `{ "vehicleId": "KA01AB1234" }`. Log in as the driver afterwards so their token includes DRIVER.
  4. As the rider: `POST /rider/requestRide` with pickup `[77.5946, 12.9716]`, dropoff `[77.6412, 12.9784]` (Bengaluru), `paymentMethod: "CASH"`.
  5. As the driver: `acceptRide/{rideRequestId}` → note the ride `id` and `otp` → `startRide/{rideId}` with `{ "otp": "..." }` → `endRide/{rideId}`.
  6. Rider `rateDriver`, driver `rateRider` (`{ "rideId": ..., "rating": 5 }`).
  7. Repeat with `paymentMethod: "WALLET"`.
- [x] Fix (as Java practice, with the tutor guiding) whatever blocks that run:
  - **Bug 1 (certain):** `acceptRide`/`startRide`/`endRide` in `DriverController` are `private`. Spring calls them through a security proxy, where `driverService` is null. Make them `public`, and make `endRide`'s path variable match its path (`/endRide/{rideId}`).
  - **Bug 4 (certain):** `RatingServiceImpl` averages ratings that include `null`s (rides not rated yet), which throws a NullPointerException. Filter out nulls before averaging.
  - **Bug 6 (check):** `WalletServiceImpl.deductMoneyFromWallet` adds the debit transaction to the wallet's list without saving it. `endRide` goes through this code for **both** CASH and WALLET payments. If `endRide` fails or no DEBIT row appears in `wallet_transaction`, save the transaction explicitly, the way `addMoneyToWallet` does.
  - **Check:** does the `acceptRide` response have a non-null `pickupLocation`? The request uses `pickUpLocation`, and ModelMapper may not match the two spellings. Phase 9's driver map needs it; if it's null, map the field explicitly in `RideServiceImpl.createNewRide`.
  - Bug 3 (surge pricing never applies) doesn't block anything; leave it unless the learner wants to fix it.
- [x] Keep the `.http` file. Later phases use it to act as the "other side" (e.g. the driver in Phase 6).

**Done when:** the whole ride runs for both CASH and WALLET without errors, and both ratings save.

**Check your understanding:** Why does a private controller method break only when the class has `@Secured`? What's the difference between the 401 and 403 responses you saw?

## Phase 1: Setup and Angular fundamentals

**Concepts to teach:** what the Angular CLI generates; `main.ts` → `bootstrapApplication` → `app.config.ts`; what a standalone component is (decorator, `selector`, `imports`, template, styles); interpolation `{{ }}`, property binding `[x]`, event binding `(x)`; `signal()`, `computed()`, reading a signal by calling it in a template; **zoneless change detection** (why signals are how Angular knows what to re-render); the **Angular DevTools** browser extension.

- [x] Install Node LTS and the CLI: `npm i -g @angular/cli@latest`. From `e:\uberApp`, run `ng new uber-angular --style=scss --skip-git` (`e:\uberApp` is already a git repo). Don't turn on SSR. Accept zoneless if asked.
- [ ] Install the Angular DevTools browser extension.
- [x] `cd uber-angular && ng add @angular/material`: pick any palette for now (the brand palette comes in Phase 5) and turn on typography.
- [ ] In `src/styles.scss`, load the chosen font (link in `index.html`) and add a global `@media (prefers-reduced-motion: reduce)` rule that shortens all transitions and animations.
- [x] Create `proxy.conf.json` mapping `/api` to `http://localhost:8080` with `"secure": false` and `"pathRewrite": { "^/api": "" }`. Register it under `serve.options.proxyConfig` in `angular.json`.
- [x] Warm-up exercise: in the root `App` component, add a counter using `signal(0)`, a `computed` that doubles it, and a Material button (`mat-flat-button`) that increments it. Inspect the signals in Angular DevTools. Delete the counter at the end of the phase.

**Done when:** `ng serve` shows the Material button working. With the backend running, opening `http://localhost:4200/api/auth/login` in the browser gets a JSON response from Spring (an error is fine), which proves the proxy works.

**Check your understanding:** Why does the proxy avoid CORS, and why the `/api` prefix? What's the difference between `signal` and `computed`? In a zoneless app, why doesn't changing a plain class field update the screen?

## Phase 2: Typed models, HttpClient and response unwrapping

**Concepts:** TypeScript interfaces and union types; `provideHttpClient(withInterceptors([...]))`; `HttpClient` returns cold Observables; `pipe`, `map`, `catchError`; what an interceptor is (`HttpInterceptorFn`, `req`, `next`).

- [x] `core/models.ts`: interfaces mirroring `uberApp/.../dto/*.java`, namely `UserDTO`, `RiderDTO`, `DriverDTO`, `PointDTO`, `RideRequestDTO`, `RideDTO`, `RatingDTO`, `LoginResponseDTO`, plus `ApiResponse<T>`, `ApiError` (`status: string`), `Page<T>`, and the enum union types. Dates are `string`s. Copy field names exactly (`pickUpLocation` vs `pickupLocation`).
- [x] `core/api-interceptor.ts`: `apiInterceptor: HttpInterceptorFn`.
  - For JSON responses that have a `data` field, it replaces the body with `body.data`.
  - On an `HttpErrorResponse`, it rethrows an `Error` whose message is `error.error?.apiError?.message ?? 'Something went wrong'`. The body may be empty, e.g. on a 403 without a token.
- [x] Register it in `app.config.ts`.

**Done when:** a temporary call `inject(HttpClient).post<UserDTO>('/api/auth/signUp', {...})` logs a plain `UserDTO`, not the wrapper. Signing up the same email twice logs "User already exists with email …". A temporary `GET /api/rider/getMyProfile` without a token logs "Something went wrong" rather than crashing.

**Check your understanding:** Why unwrap in an interceptor instead of in every service? What does `subscribe` do, and what happens without it?

## Phase 3: Auth (sign up, login, token storage)

**Concepts:** services and `providedIn: 'root'`; `inject()`; reactive forms (`FormBuilder.nonNullable`, `Validators`, `formControlName`); Material form fields (`mat-form-field`, `mat-error`); `Router.navigate`; `MatSnackBar` for errors; a first unit test with `provideHttpClientTesting` + `HttpTestingController`.

- [x] `core/auth-service.ts`: `AuthService` with:
  - `token = signal<string | null>(localStorage.getItem('accessToken'))`
  - `user = computed(() => decodeJwt(this.token()))` → `{ id: number; email: string; roles: Role[] } | null`, where `decodeJwt` does the base64url handling from the facts table
  - `isLoggedIn = computed(() => !!this.user())`
  - `hasRole(role: 'RIDER' | 'DRIVER' | 'ADMIN'): boolean`
  - `signup(dto: { name: string; email: string; password: string }): Observable<UserDTO>`
  - `login(email: string, password: string): Observable<void>`, which stores the token through `setToken`
  - `logout(): void`
  - `setToken(token: string | null): void`, which keeps the signal and `localStorage` in sync. Phase 4 uses it too.
- [x] `core/auth-interceptor.ts`: `authInterceptor`, which adds `Authorization: Bearer <token>` when a token exists, **except** for `/api/auth/login`, `/api/auth/signUp` and `/api/auth/refresh`. Ask the learner to explain why (see the facts table).
- [x] `auth/signup` and `auth/login` components:
  - Reactive forms with validation: name required, valid email, password at least 6 characters.
  - Disable the submit button while the request runs.
  - Show backend errors in a snackbar. For a 401 from login, show "Invalid email or password".
  - After login, go to `/driver` if the user has the DRIVER role, otherwise `/rider`. These pages don't exist until Phase 5; until then a placeholder page is fine.
- [ ] Test: `AuthService.login` stores the token in the signal and `localStorage` (use `HttpTestingController` to answer the login request). Run it with `ng test`.
- [ ] If Signal Forms are stable in the installed version: after the reactive login form works, the tutor shows the same form written with Signal Forms and compares the two. The learner keeps whichever they prefer.
- [ ] **UI and motion:**
  - Split-screen auth pages: a bold brand panel (app name, logo mark, headline, gradient) on one side and the form in a rounded card on the other. On mobile, the form appears alone.
  - The card fades and slides in on enter.
  - The submit button shows an inline spinner while loading.
  - Invalid fields give a short shake animation on submit.

**Done when:** the auth pages look like a product, not a demo. You can sign up, then log in; the token is in `localStorage`; reloading the page keeps you logged in; a wrong password shows "Invalid email or password"; the test passes.

**Check your understanding:** Why is a service a singleton here? What would break if the token lived only in a component? Why is the refresh token in an HttpOnly cookie and not in `localStorage`?

## Phase 4: Silent token refresh

**Concepts:** RxJS `catchError` + `switchMap` for retrying; `HttpContext` tokens to mark retried requests; interceptor order; avoiding infinite loops; testing an interceptor.

- [x] Extend `authInterceptor`:
  - On a **401** from a request other than login, signup or refresh, call `POST /api/auth/refresh` once.
  - Store the new access token through `setToken`, and retry the original request with the new header.
  - If the refresh fails, call `logout()` and navigate to `/login`.
- [x] Use an `HttpContextToken<boolean>` (`RETRIED`) so a request is retried at most once.
- [x] Register interceptors as `withInterceptors([apiInterceptor, authInterceptor])`. The **first one is outermost**, so `authInterceptor` sees the raw 401 `HttpErrorResponse` before `apiInterceptor` turns it into a plain `Error`. Reversed, the refresh logic never sees a 401. Teach this ordering rule explicitly.
- [ ] Test: first call returns 401 → the interceptor calls refresh → the retried call returns 200 with the new `Authorization` header. A second test: refresh fails → `logout()` is called.
- [ ] Optional stretch goal: share one in-flight refresh between parallel 401s using `shareReplay(1)`.

**Done when:** after 10+ minutes idle (or after editing `localStorage.accessToken` to garbage), the next API call still succeeds without a visible logout. Clearing the site's cookies and repeating sends you to `/login`. Both tests pass.

**Check your understanding:** Why must the refresh call go without an `Authorization` header? What would happen without the `RETRIED` marker? What happens if the interceptor order is reversed?

## Phase 5: Routing, layout, guards and theming

**Concepts:** `provideRouter(routes)`; lazy loading with `loadComponent`; child routes; `CanActivateFn` and returning a `UrlTree`; `routerLink`/`routerLinkActive`; content projection with `<ng-content>` (including named slots via `select`); Material toolbar, sidenav and list; M3 theming with Sass and CSS variables.

- [x] `core/auth-guard.ts`: `authGuard: CanActivateFn`, which redirects to `/login` with a `UrlTree` when logged out, and `roleGuard(role): CanActivateFn`, which redirects to `/` when the role is missing.
- [x] `app.routes.ts`:
  - `/login` and `/signup` are public.
  - `''` loads the shell (`authGuard`). Its children are `rider/...` (`roleGuard('RIDER')`) and `driver/...` (`roleGuard('DRIVER')`), all lazy-loaded.
  - The empty child path sends drivers to `/driver` and everyone else to `/rider`.
  - `**` redirects to `''`.
- [x] `shared/shell`: a toolbar showing the app name and the user's email from `AuthService.user()`, a logout button, nav links based on role, and a `<router-outlet>`.
- [ ] `shared/card`: a `Card` component with a header slot, a body slot and an actions slot (`<ng-content select="...">`). All dashboard cards from here on use it.
- [ ] **Theming:**
  - Run `ng generate @angular/material:theme-color` with the brand hex, and use the generated palette in the `mat.theme` call in `styles.scss`.
  - Apply the theme for light and dark via `color-scheme`.
  - Create `src/styles/_tokens.scss` for the tokens Material doesn't provide: radius scale, spacing scale, motion durations and easings, as CSS variables.
  - `core/theme-service.ts`: `ThemeService` with `mode = signal<'light' | 'dark' | 'system'>`, saved in `localStorage` and applied to `document.documentElement`.
- [ ] **UI and motion:**
  - Turn on `withViewTransitions()` in `provideRouter` and style the transition with `::view-transition-old/new` CSS (a cross-fade with a small slide).
  - A light/dark toggle in the toolbar whose icon morphs between sun and moon.
  - A sidenav on desktop and a **hand-built** bottom navigation bar on mobile (`BreakpointObserver` + `routerLinkActive`), with an animated indicator on the active item.

**Done when:**
- Pages animate on navigation, the theme toggle survives a reload, and the layout switches between desktop and mobile at 375px.
- A logged-out visit to `/rider` redirects to `/login`, and a rider visiting `/driver` is redirected.
- Refreshing the browser on `/rider` still shows the app (this is what the `/api` prefix protects).
- The browser's network tab shows rider and driver code loading as separate chunks.

**Check your understanding:** Why return a `UrlTree` instead of calling `router.navigate` in a guard? What does lazy loading buy you? What problem does `<ng-content>` solve that inputs can't?

## Phase 6: Rider: request a ride

**Concepts:** component inputs and outputs with `input()`/`output()`; `model()` for two-way binding; `ControlValueAccessor` (optional); custom pipes; `AsyncPipe` vs `toSignal`; polling with `timer` + `switchMap` and cleanup with `takeUntilDestroyed`.

- [x] `rider/rider-service.ts`: `RiderService` with:
  - `requestRide(dto: { pickUpLocation: PointDTO; dropOffLocation: PointDTO; paymentMethod: PaymentMethod }): Observable<RideRequestDTO>`
  - `cancelRide(rideId: number): Observable<RideDTO>`
  - `rateDriver(rideId: number, rating: number): Observable<DriverDTO>`
  - `getMyProfile(): Observable<RiderDTO>`
  - `getMyRides(pageOffset: number, pageSize: number): Observable<Page<RideDTO>>`
- [x] `shared/point-input`: a latitude and longitude number-input pair that emits a `PointDTO`, **longitude first**. It validates lat between -90 and 90 and lng between -180 and 180. Test values: pickup `[77.5946, 12.9716]`, dropoff `[77.6412, 12.9784]`.
- [x] `shared/ride-status-label-pipe.ts`: `RideStatusLabelPipe` turns `CONFIRMED` into "Driver on the way", `ONGOING` into "On trip", `ENDED` into "Completed" and `CANCELLED` into "Cancelled".
- [ ] `shared/ride-status-chip`: a `mat-chip` with a color and icon per `RideStatus`, labelled with the pipe.
- [x] `rider/request-ride` component:
  - A form with pickup, dropoff and payment method. On submit, show the returned fare (`currency:'INR'`) and request ID.
  - Then show "Finding your driver…" with **no Cancel button** (the backend can't cancel a pending request).
  - Poll `getMyRides(0, 1)` every 5 s. A ride counts as this request's only if its `createdTime` is **after** the request's `requestedTime`; older rides are ignored.
  - Keep polling until the ride is `ENDED` or `CANCELLED`.
  - While `CONFIRMED`, show the **OTP** prominently (the rider tells it to the driver) and a Cancel button. Stop polling when the component is destroyed.
- [ ] `shared/ride-timeline`: Requested → Confirmed → Ongoing → Ended, driven by an `input()` of the current status.
- [x] To test without the driver UI, act as the driver with the Phase 0 `.http` file (accept, start, end).
- [ ] **UI and motion:**
  - Big "Where to?" heading; pickup and dropoff inputs stacked and joined by a dotted vertical line with dot icons.
  - Payment method as two selectable cards, not plain radios.
  - The fare counts up when it appears (a signal updated per animation frame).
  - A pulsing "Finding your driver…" animation while polling.
  - On confirmation, a ride card slides in with the OTP digits revealed one by one; the timeline's active step animates as the status changes.

**Done when:** a rider can request a ride and see the fare. As you drive the ride through the `.http` file, the screen moves through Confirmed (OTP shown) → Ongoing → Ended without a reload. An older ride never shows up as the new one. Swapped coordinates are caught by validation before sending.

**Check your understanding:** When should you use `toSignal` and when `AsyncPipe`? Why must polling be cleaned up, and what does `takeUntilDestroyed` do? Why is a pipe better than a function call in the template for the status label?

## Phase 7: Rider: ride history and profile

**Concepts:** `httpResource` / `resource` for loading data as signals (check angular.dev for its status in the installed version); `linkedSignal`; `mat-table` + `mat-paginator`; skeleton loading states.

- [x] `rider/rider-profile` component: load the profile with `httpResource`; show name, email and rating. Handle its loading and error states in the template.
- [x] `rider/my-rides` component:
  - Keep `pageIndex` and `pageSize` as signals, and use `linkedSignal` so `pageIndex` resets to 0 whenever `pageSize` changes.
  - Load rides with `httpResource` built from those signals, so changing a page refetches on its own.
  - Show a `mat-table` (id, status chip, fare, payment, created time with the `date` pipe) and a `mat-paginator`.
  - Row actions: Cancel (only when `CONFIRMED`) and Rate (only when `ENDED`; 1–5, `mat-select` or stars).
- [ ] **UI and motion:**
  - Skeleton rows while loading, staggered row entry, and a friendly empty state.
  - On mobile, rides show as a card list (using `Card`) instead of a table.
  - Profile: an avatar with initials, and the rating as stars.

**Done when:** paging works, changing the page size jumps back to page 1, the Cancel and Rate buttons appear only in the right states, and the screen looks right at 375px.

**Check your understanding:** What does `httpResource` give you that a manual `subscribe` doesn't? When would you choose `linkedSignal` over `computed`?

## Phase 8: Driver features

Needs the Phase 0 backend fixes and the driver account from Phase 0.

**Concepts:** reusing components and services; derived UI state with `computed`; confirmation dialogs with `MatDialog`; custom attribute directives (`@Directive`, `host` listeners, `ElementRef`); `effect()` and when not to use it.

- [x] `driver/driver-service.ts`: `DriverService` with:
  - `acceptRide(rideRequestId: number): Observable<RideDTO>`
  - `startRide(rideId: number, otp: string): Observable<RideDTO>`
  - `endRide(rideId: number): Observable<RideDTO>`
  - `cancelRide(rideId: number): Observable<RideDTO>`
  - `rateRider(rideId: number, rating: number): Observable<RiderDTO>`
  - `getMyProfile(): Observable<DriverDTO>`
  - `getMyRides(pageOffset: number, pageSize: number): Observable<Page<RideDTO>>`
- [x] **Watch the parameter naming:** `startRide` and `endRide` take a **ride id**, not a ride request ID. Only `acceptRide` takes a ride request ID.
- [x] `driver/driver-dashboard` component:
  - A profile card (rating, vehicle).
  - An availability card that is **read-only**: there's no toggle endpoint until Phase 10.
  - A "today's earnings" card computed client-side: the sum of `fare × 0.7` for `ENDED` rides whose `endedAt` is today, from `getMyRides(0, 50)`. The 0.7 is the driver's share after the backend's 30% `PLATFORM_COMMISSION`. Label it as an estimate.
  - An "Accept ride request" field for the request ID.
  - A "current ride" card driven by a `signal<RideDTO | null>`. It shows only the actions valid for the ride's status: CONFIRMED → OTP input + Start, or Cancel (with a `MatDialog` confirmation); ONGOING → End; ENDED → rate the rider.
  - **Never display `ride.otp` here.**
- [x] `shared/auto-advance.ts`: an `AutoAdvance` directive for the four OTP digit boxes. Typing a digit moves focus to the next box; Backspace on an empty box moves back.
- [x] `driver/driver-rides`: extract the Phase 7 table into a shared `RidesTable` component, with an `input()` for the rides page and an `output()` for row actions, and use it on both the rider and driver sides. That's the refactoring lesson of this phase.
- [ ] **UI and motion:**
  - A bento-grid dashboard built from `Card`s, with the current-ride card spanning two columns and an animated status dot on the availability card.
  - The OTP boxes shake when the OTP is wrong.
  - Ride actions as one large full-width primary button whose label and color animate with the status.
  - A checkmark animation when a ride ends; reuse `RideTimeline`.

**Done when:**
- An end-to-end ride works with two browsers (one normal, one incognito): rider requests → driver accepts → rider sees the OTP → driver starts with the OTP → driver ends → both rate each other.
- A wrong OTP shows "OTP is not valid".
- The driver screen never shows the OTP.

**Check your understanding:** Where should "which actions are allowed" logic live, and why? When is `effect()` the wrong tool? Why is OTP auto-advance a directive and not a component?

## Phase 9: Map for picking locations (Leaflet)

**Concepts:** integrating a non-Angular library; `@defer` to load heavy code only when needed; `viewChild()` + `afterNextRender` for DOM access; `DestroyRef` cleanup; wrapping imperative code in a component with signal inputs and outputs.

- [ ] `npm i leaflet @types/leaflet` and add Leaflet's CSS to `angular.json` styles. Use OpenStreetMap tiles (`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`) with attribution.
- [ ] `shared/map-picker`: clicking the map places a marker and emits a `PointDTO` built as `[latlng.lng, latlng.lat]`. Use `L.divIcon` with custom SVG markers; that also avoids Leaflet's default marker images, which break with bundlers. Call `map.remove()` on destroy.
- [ ] Wrap the map in `@defer (on viewport)` with a skeleton `@placeholder`, so Leaflet loads as a separate chunk only when the map is shown.
- [ ] Show both pickup and dropoff markers on the request-ride page, and the current ride's markers on the driver dashboard. The driver side uses `ride.pickupLocation`, which needs the Phase 0 check.
- [ ] **UI and motion:**
  - Make the request page map-first: a full-screen map with the form in a floating rounded panel. On mobile, use a draggable bottom sheet (`MatBottomSheet`, or a CSS sheet with `cdkDrag`).
  - Markers in brand colors with a drop-in animation when placed, and a line drawn between pickup and dropoff.
  - A dark map tile style in dark mode (e.g. CARTO dark tiles, with attribution).
  - Pan the map smoothly with `flyTo` when a point is set.

**Done when:** a rider can request a ride using only map clicks; the fare matches what the number inputs gave for the same points; the network tab shows Leaflet loading only when the map appears.

**Check your understanding:** Why can't the map be created in the constructor? What leaks if `map.remove()` isn't called? What does `@defer` change in the build output?

## Phase 10: Quality and stretch goals (pick any)

- [ ] **Design review pass:** audit every screen against the "Design and motion direction" section.
  - Contrast in both themes meets WCAG AA.
  - Keyboard focus is visible and the order makes sense.
  - Reduced-motion is respected (DevTools → Rendering → emulate `prefers-reduced-motion`).
  - Nothing jumps around while loading.
  - Fix the worst three issues.
- [ ] **Loading UX:** a global `mat-progress-bar` driven by a pending-requests counter signal, which a third interceptor increments and decrements.
- [ ] **Backend extensions (Java practice)**, each followed by its frontend change:
  - `GET /drivers/pendingRequests` returning nearby PENDING `RideRequestDTO`s (reuse the spatial query pattern in `DriverRepository`), replacing the "type a request ID" field with a polled list.
  - A wallet endpoint (balance and transactions for the current user), replacing the client-side earnings estimate and adding a wallet page for riders.
  - `POST /drivers/availability` to toggle online/offline, making the availability card interactive.
  - `POST /rider/cancelRequest/{rideRequestId}` for PENDING requests, adding Cancel to "Finding your driver…".
  - `POST /auth/logout` that clears the refresh cookie (`Max-Age=0`), called from `logout()`.
  - Leave `otp` out of the driver's `RideDTO`.
- [ ] **More tests:** a component test for the login form's validation, and one for `roleGuard`.
- [ ] **Production build:** moved to Phase 11 (Firebase Hosting rewrites keep one origin, so no CORS config is needed).

## Phase 11: Deploy to Google Cloud (free tier)

Added 2026-12-19 at the learner's request. Do it in its own session, after the app is finished. Free-tier limits change: check the current pricing pages before starting.

**Target setup (chosen for $0 at portfolio traffic):**

| Part | Service | Why |
|---|---|---|
| Angular | Firebase Hosting (Spark plan) | free static hosting with HTTPS |
| Spring Boot | Cloud Run, scales to zero | free monthly allowance; no server to manage |
| PostgreSQL + PostGIS | Neon or Supabase free tier | Cloud SQL has no free tier |
| `/api/**` | Firebase Hosting rewrite to Cloud Run | one origin, like the dev proxy: no CORS, the HttpOnly cookie still works |

**Concepts:** containers and a Dockerfile; build-time vs run-time configuration; environment variables and secrets; production Angular builds; same-origin vs cross-origin cookies over HTTPS; cold starts; budgets.

- [ ] **Account safety first:** create the project, link billing, and set a **budget alert** (e.g. ₹100) before creating anything else.
- [ ] **Database:** create a free Neon or Supabase Postgres, run `CREATE EXTENSION IF NOT EXISTS postgis;`, and point a local backend run at it once to let Hibernate create the tables. Check whether `data.sql` runs on startup and whether that is wanted in production.
- [ ] **Backend config:** read every secret from environment variables (`DB_*`, `JWT_SECRET_KEY`, SMTP); nothing secret in `application*.properties` or git. Decide what `application-prod.properties` is for (it may hold the old AWS settings) and make a profile for this deployment.
- [ ] **Cookie for HTTPS:** set `Secure`, `SameSite=Lax` and a `Max-Age` on the refresh cookie (pairs with the Phase 10 `/auth/logout` item).
- [ ] **Containerise the backend:** a multi-stage Dockerfile (JDK 22 to build, JRE to run), with the JVM heap capped for a small container. Build and run it locally against the cloud database first.
- [ ] **Cloud Run:** push the image to Artifact Registry, deploy with env vars from Secret Manager, minimum instances 0. Note the cold start on the first request after idle. Lock the service so only Firebase Hosting traffic is expected (or accept public, since Spring Security guards the API).
- [ ] **Angular production build:** `ng build` (fix the Roboto font download that failed in Phase 3), then `firebase init hosting` with `dist/uber-angular/browser`, an SPA fallback to `index.html`, and a rewrite of `/api/**` to the Cloud Run service. The `/api` prefix must be stripped before Spring sees it, as the dev proxy's `pathRewrite` did: either add `server.servlet.context-path=/api` in the prod profile, or handle it in Spring.
- [ ] **Smoke test on the live URL:** sign up, log in, reload (still logged in), silent refresh after 10 minutes, a full ride with two browsers, map picker, ratings.
- [ ] **Write it down:** a short `docs/deploy.md` with the commands, the env vars (names only) and how to redeploy.

**Done when:** the app works end to end on a public HTTPS URL, the budget alert is set, no secret is in git, and the bill shows $0.

**Check your understanding:** Why does the Firebase rewrite remove the need for CORS? What would break for the refresh cookie if the frontend and API were on different domains? What does scaling to zero save, and what does it cost the user?

## Review Focus (likely failure modes; the tutor checks these in reviews)

1. **Lat/lng order:** `PointDTO.coordinates` is `[lng, lat]`. Swapped values give wrong fares or OSRM errors (Phase 6 validation, Phase 9 map conversion).
2. **Tokens on the wrong requests:** sending an expired Bearer token to `/api/auth/refresh` makes refresh fail with 401; not sending one to `onBoardNewDriver` gives 403 (Phases 3–4).
3. **Expired token mid-session:** must refresh silently, not log out; interceptor order matters (Phase 4).
4. **Unwrapped `ApiResponse` and empty error bodies:** errors live in `error.error.apiError.message`, and a 403 without a token has no body at all (Phase 2).
5. **Action shown in the wrong state, or data shown to the wrong side:** e.g. Start on an ENDED ride (backend 500), Cancel while a request is still pending, or the OTP on the driver screen (Phases 6–8).
6. **Polling picks up the wrong ride or never stops:** match by `createdTime` after `requestedTime`, and stop on ENDED, CANCELLED or destroy (Phase 6).
7. **Motion that hurts usability:** animations that block input, run longer than 400ms, cause layout shift, or ignore `prefers-reduced-motion`; dark mode with unreadable contrast (Phase 10 design review).
8. **Stale roles after onboarding:** a user made a driver keeps a RIDER-only JWT until they log in again (Phase 0 setup, Phase 8).
