# c-topup — SCM GUI : Knowledge Transfer (KT) Document

This document is a developer-oriented Knowledge Transfer (KT) guide for the **c-topup Sales Channel Management (SCM) GUI**. It is meant to bring an on-boarding developer up to speed on the codebase so they can work independently on the project — from spinning up the app locally, to understanding how authentication, authorization, theming, API calls and business modules are wired together.

If you need a non-technical overview of the project (features, stack, deployment), see [`README.md`](./README.md).

---

## 1. What This Project Is

`c-topup` is a **client-side React single-page application (SPA)** that acts as the Management / Operations dashboard for a telecom distribution business (BSNL / Pyro Holdings). It is the layer that back-office users (supervisors, admins, operators) use to run the business:

- Create and manage **dealers / franchises**.
- Control **wallet balances and stock**.
- Configure **commissions** for multiple product lines (prepaid FRC/OTV, postpaid, landline, MNP, CBP, FOS, SIM upgrade).
- Set up **plans, denominations, MNP and number series**.
- Run **bulk operations** (recharge, purge) and **reports**.
- Generate **invoices** and track **commissions**.
- Manage **SIM inventory** and lifecycle (sale upload, upgrade, CAF, FOS).

There is **no backend in this repository** — it is purely the front-end. All data comes from a set of REST microservices (see §7 Configuration). The server-side services that back these endpoints live elsewhere.

---

## 2. Tech Stack

| Concern | Technology |
| --- | --- |
| Framework / build | React 18, `react-scripts` 5 (Create React App) |
| Language | JavaScript (ES6+), mix of `.js` / `.jsx` — **no TypeScript** |
| Routing | React Router DOM 6 (`BrowserRouter`, `Routes`, `Route`) |
| State | Local `useState`/`useEffect` (dominant), Redux (`react-redux`), TanStack React Query (only in `AddTable.jsx`), React Context (OTP) |
| Styling | Bootstrap 5.3, react-bootstrap, CSS files |
| Icons | Font Awesome, lucide-react, react-icons |
| Tables | material-react-table, react-bootstrap tables |
| Charts | ApexCharts, Chart.js, Recharts, CanvasJS (multiple libraries in use) |
| Realtime | StompJS + SockJS (WebSocket for activity/queue monitoring) |
| HTTP | Native browser `fetch()` — **Axios is installed but not actually used** |
| Forms | react-hook-form (declared), plus many manual forms |
| Notifications | react-hot-toast, react-toastify, sweetalert |
| Export | xlsx (Excel), jspdf-autotable (PDF) |
| Deploy | Docker (multi-stage: node → nginx), nginx.conf |

> **Heads-up for a new dev:** multiple libraries overlap (several chart libraries, two toast libraries). Check what a specific file imports before assuming a convention — each component tends to do its own thing.

---

## 3. Getting Started

### 3.1 Prerequisites

- Node.js **20** (must match the Docker build stage) and npm.
- Access to a reachable backend, or the ability to change `public/config.json` endpoints (see §7).

### 3.2 Install & run

```bash
npm install        # install dependencies
npm start          # dev server on http://localhost:3000
npm test           # Jest in watch mode
npm run build      # production build -> build/ (sourcemaps disabled)
```

### 3.3 The two scripts to remember

| Script | What it does |
| --- | --- |
| `npm start` | Development mode with HMR; picks up `config.json` changes on reload. |
| `npm run build` | Production bundle to `build/`. Note the inline `GENERATE_SOURCEMAP=false`; inspect `package.json` scripts before assuming standard behavior. |

> There is **no lint script** defined in `package.json` (only CRA's default ESLint via `react-app`). There is **no `lint` / `typecheck` command**; rely on CRA's build-time warnings.

---

## 4. Where To Start Reading

The mental model of the app, top down:

1. **`src/index.js`** — entry point. Wraps `<App />` in `<BrowserRouter>` inside `<React.StrictMode>`.
2. **`src/App.js`** (~1,300 lines) — the biggest and most important file.
   - Central routing hub with ~85 routes.
   - Two route trees: **logged-in routes** (wrapped in Header + Sidebar layout) and **public/auth routes** (login, forgot password, change password).
   - Hosts the **idle-timeout** logic (logout after ~300s) and the **tab-close logout** handlers (`sendBeacon` / image beacon / `fetch keepalive`).
   - Contains the auth gate that decides whether to show the app shell or redirect to login.
   - Disables right-click and dev-tools shortcuts — treat this as cosmetic, not security.
3. **`src/ConfigLoader.jsx`** — async loader for `public/config.json`. Exposes getter functions (`getDealerUrl()`, `getWalletUrl()`, `getCommission()`, …) that every component calls to obtain its microservice base URL. **Learn this file first** — it tells you every backend service and its accessor.
4. **`src/components/privateRoutes.js`** — `<PrivateRoute permissionKey="...">` guard component. Reads a permission flag from `localStorage` and either renders children or `Navigate`s to `/`.
5. **`src/components/LoginPage/Ctopuplogin.jsx`** (~1,000 lines) — the login + OTP flow and where **all user info + permission flags are written into `localStorage`**.
6. **`src/components/Sidebar/Sidebar.jsx`** (~2,500 lines) — the navigation shell that conditionally shows menu items based on the same `localStorage` permission flags.
7. **`src/components/Header/Header.jsx`** — top bar with user info and logout.

---

## 5. Authentication & Authorization

### 5.1 Login flow (multi-step)

1. User enters **HRMS ID + username + password** on `Ctopuplogin.jsx`.
2. The app calls a server endpoint to validate credentials; the server sends an **OTP to the user's registered mobile number**.
3. The user enters the OTP; the app calls a `validateOtp` endpoint.
4. On success the server returns a **`userInfo` object**, which the app stores in `localStorage`.
5. Every sensitive/back-end mutation is **OTP-gated**: `sendOtp → validateOtp → perform operation`. You will see this pattern repeated across most modules (see §8 pattern).

### 5.2 What lands in localStorage

After login, `Ctopuplogin.jsx` persists a large set of keys via `localStorage.setItem`:

- Identity: `LoggedinUsername`, `hrmsid`, `mssdin`, `username`, `ssaId`, `zoneid`, `firstName`, `roleId`, `userInfo`.
- Permission flags (each maps to a menu/route guard): `dealer_permissions`, `wallet_permissions`, `user_permissions`, `commission_permissions`, `plans_numberpermissions`, `reports_permissions`, `varep_reports`, `transactionStatus`, `topupReversal`, `mobileApp`, `bulkRecharge`, `bulkPurge`, `e_auction`, `screen_permissions`, `denominations`, `landlineCommissions`, `postpaidCommissions`, `prepaidCommissions`, `caf_postpaid`, `pendingClearence`, `inReconsilation`, `stockCheck`, `dealerStatus`, `dealerMpinReset`, `franchiseAddBalance`, `userActivityReports`, `simInventory`, `simSaleUpload`, `deferredCommission`, `cbp`, `mnp`, `frcStv`, `simUpgrade`, etc.

> **⚠️ Security note:** `Ctopuplogin.jsx:345` stores `Password` in plaintext in `localStorage` (later read in `ChangePass.jsx`). This is a known vulnerability — credentials should never be persisted client-side. See §11.

### 5.3 How authorization works (and its limits)

- `PrivateRoute` in `src/components/privateRoutes.js` checks `localStorage.getItem(permissionKey) === "1"` (after stripping quotes). If matched, render the route; otherwise redirect to `/`.
- `Sidebar.jsx` uses the same flags to show/hide menu items.
- **Because these are client-side checks, any user can set `localStorage.dealer_permissions = "1"` in devtools to unlock screens.**
- The same applies to the `Authorization: Bearer <token>` headers used in some downloads (they read `localStorage.getItem('token')`).

> **Critical:** Authorization **must** also be enforced server-side. The front-end flags are only for UI convenience, not real security. Do not rely on the SPA to protect a screen — protect the API.

---

## 6. Project Structure

```
ctopupSCMupated/
├── Dockerfile          # multi-stage: node:20-alpine build -> nginx:alpine serve
├── nginx.conf          # SPA fallback to index.html; no-cache for config.json
├── package.json        # deps + scripts
├── public/
│   ├── config.json     # ALL backend endpoint URLs (read the README first)
│   └── index.html      # static shell
├── build/              # production build output (committed)
├── ctopupv2-scm/       # old backup build — ignore
├── postman/            # Postman API collections (Commission, User, Dealer & Plan)
└── src/
    ├── index.js                # entry, BrowserRouter
    ├── App.js                  # routing, auth gate, idle timeout, layout
    ├── App.test.js             # default CRA template test (not meaningful)
    ├── ConfigLoader.jsx        # runtime config + URL getters
    ├── services/
    │   └── denominationService.js   # one of the only abstracted services
    └── components/
        ├── privateRoutes.js              # route-level permission guard
        ├── LoginPage/                    # Ctopuplogin, ChangePass
        ├── ForgotPassword.jsx
        ├── Sidebar/Sidebar.jsx           # nav + all permission-driven menu logic
        ├── Header/Header.jsx             # top bar + logout
        ├── Otp/Globalotp.js              # global OTP context
        ├── common/                       # ErrorBoundary, MessagePopup
        ├── DealerManagement/             # dealer creation/modification/status/tree
        ├── WalletManagement/             # wallet adjustments, dealer stock, purge
        ├── UserManagement/               # user CRUD + permissions
        ├── Commission/ and sub-dirs      # prepaid/postpaid/landline/MNP/FRC/CBP/FOS
        ├── Plan&NumberConfiguration/     # plans, denominations, MNP, number series
        ├── BulkRecharge/                 # bulk recharge + reports
        ├── VarepReports/                 # VAREP ops + reports
        ├── SimUpgrade, CAF, FOS, FMTCreation, SimInventory, Simsaleupload
        ├── InvoiceManagement/            # deferred invoices
        ├── Denomination/                 # bulk denomination create/delete/download
        ├── E-Auction/                    # e-auction module
        ├── TopupReversal, TransactionStatus, Pendingclearence, PyroInReconcillation
        ├── ApexCharts, BarChart, PieChart # chart components
        └── ... (many more)
```

**Organizing principle:** code is grouped **by business domain** into folders under `src/components/`. When adding a new feature, create/use the matching domain folder and add the route in `App.js` plus the menu item + permission in `Sidebar.jsx`.

---

## 7. Configuration & Backend Access

### 7.1 The config file

All backend endpoints live in **`public/config.json`**:

```json
{
  "DealerUrl":         "https://scmgui.pyrogroup.com/ctopup-dealer-api",
  "WalletUrl":         "https://scmgui.pyrogroup.com/ctopup-wallet-api",
  "Userurl":           "https://scmgui.pyrogroup.com/ctopup-user-api",
  "Plansurl":          "https://scmgui.pyrogroup.com/ctopup-plans-api",
  "Transactionurl":    "https://scmgui.pyrogroup.com/ctopup-recharge-api",
  "Reconcillationurl": "https://scmgui.pyrogroup.com/ctopup-reconciliation-api",
  "Postpaidurl":       "https://scmgui.pyrogroup.com/ctopup-api-postpaid",
  "LandlineUrl":       "https://scmgui.pyrogroup.com/ctopup-api-landline",
  "baseurlotp":        "https://scmgui.pyrogroup.com/ctopup-db-api",
  "StockUrl":          "https://scmgui.pyrogroup.com/ctopup-stock-api",
  "SimUrl":            "https://scmgui.pyrogroup.com/ctopup-api-cymn",
  "Appuserurl":        "https://scmgui.pyrogroup.com/ctopup-api-bsnl-user-app",
  "Franchiseurl":      "https://scmgui.pyrogroup.com/ctopupfmis-reports-api",
  "EAuction":          "https://scmgui.pyrogroup.com/ctopup-api-eauction",
  "Mnpurl":            "https://scmcommissions.pyrogroup.com/ctopup-api-mnp-commission",
  "Cbpurl":            "https://scmcommissions.pyrogroup.com/ctopup-api-cbp-commission",
  "Frcurl":            "https://scmcommissions.pyrogroup.com/ctopup-api-frc-stv-commission",
  "Deferredurl":       "https://scmcommissions.pyrogroup.com/ctopup-api-deferred-commission",
  "SimUpgradeurl":     "https://scmcommissions.pyrogroup.com/ctopup-api-sim-upgrade-commission",
  "CAFurl":            "https://scmcommissions.pyrogroup.com/ctopup-api-postpaid-caf-commission",
  "FOSurl":            "https://scmcommissions.pyrogroup.com/ctopup-api-fos-commission",
  "DataMigrationUrl":  "https://scmgui.pyrogroup.com/ctopup-data-migration"
}
```

There are **two backend host groups**:
- `scmgui.pyrogroup.com/*` — main API gateway (dealer, wallet, user, plans, recharge, reconciliation, postpaid, landline, stock, sim, app-user, franchise, e-auction, data-migration).
- `scmcommissions.pyrogroup.com/*` — commission microservices (MNP, CBP, FRC/STV, deferred, SIM upgrade, CAF, FOS).

### 7.2 How components fetch a base URL

Components do not hardcode URLs. They call the async getter from `ConfigLoader.jsx`:

```js
import { getDealerUrl } from "../../ConfigLoader";

const url = await getDealerUrl();
const res = await fetch(`${url}/some-endpoint`, { method: "POST", body: JSON.stringify(payload), headers: {...} });
```

Check `ConfigLoader.jsx` for the full list of getters: `getDealerUrl, getReconcillationUrl, getDeffered, getMNPUrl, getFranchiseUrl, getFrcUrl, getCbpUrl, getAppuserurl, getSimUrl, getScmUpgradeUrl, getWalletUrl, getUserurl, getPlansurl, getTransactionurl, getBaseurlLocal, getLandlineUrl, getSouthUrl, getbaseurlotp, getStockUrl, getPostpaidurl, getEauctionurl, getSimUpgradeUrl, getCAFUrl, getFosUrl, getDataMigrationUrl`.

> **No `.env` is used.** If you need a different backend for local development, edit `public/config.json` (or serve a different one via nginx). The nginx config is set to serve `config.json` with **no-cache** so runtime changes take effect without a rebuild.

---

## 8. The "OTP-gated Mutation" Pattern (Learn This!)

Nearly every write/delete operation in the app follows this repeated pattern. Once you understand it, you can read any module quickly:

1. **Send OTP** — the UI calls `getbaseurlotp()` + a `sendOtp` endpoint, passing the user's msisdn/username (from `localStorage`).
2. **User enters OTP + details** on a form (`react-hook-form` or controlled inputs).
3. **Validate OTP** — the app calls a `validateOtp` endpoint. On success it proceeds.
4. **Perform the operation** — the app calls the business microservice (via the appropriate `ConfigLoader` getter) with the payload, plus identity fields.

**Identity fields are almost always pulled from `localStorage`** inside each component, e.g.:

```js
const username1 = localStorage.getItem("username");
const usermsdin = localStorage.getItem("mssdin");   // mobile/SSA id
```

Because this pattern is copy-pasted across 80+ components, there is a lot of duplication: OTP logic, loading states, error handling, and toast messages are re-implemented per file.

---

## 9. Routing Walkthrough

Routing is centralized in `src/App.js`. Key points:

- **Public routes** (no shell): login, forgot password, change password, and the OTP screens.
- **Logged-in routes** are wrapped by the Header + Sidebar layout component.
- **Permission-gated routes** use `<PrivateRoute permissionKey="...">`, e.g.:

```jsx
<Route element={<PrivateRoute permissionKey="dealer_permissions"><DealerCreation /></PrivateRoute>} />
```

- **Unrestricted route example:** `<Route path="/Searchdealer" element={<Searchdealer />} />` (no guard).

To add a new screen:
1. Create the component under the right domain folder.
2. Import it in `App.js` and add a `<Route>` (wrap with `PrivateRoute` if needed).
3. Add the menu entry + permission check in `Sidebar.jsx`.

> There is **no lazy loading / React.lazy** — every route component is eagerly imported, so the whole app is one bundle.

---

## 10. Common Coding Patterns

- **Raw `fetch()` everywhere** — no central axios/fetch wrapper, no request/response interceptor, no global error toast. Each component handles its own `fetch().then().catch()`.
- **`localStorage` reads in render** — permission and identity flags are read directly during render (e.g. `localStorage.getItem("username")`), often followed by `.replace(/"/g, "")` because values are JSON-stringified on write.
- **Bearer token** — some download/report calls set `Authorization: Bearer <localStorage token>` manually.
- **Blob downloads** — Excel/PDF exports fetch a blob and trigger a browser download; some also post to `https://api.ipify.org` to capture the client IP (`LandlineCommissionDownload.jsx`, `DenominationDownload.jsx`).
- **File upload validation** — checks file extension/type and size before upload.
- **Input validation** — inline regex checks for PAN, Aadhaar (12-digit), GST, mobile lengths, etc.
- **Charts** — several report pages render ApexCharts / Recharts / Chart.js; pick whichever the specific file already imports.
- **WebSocket** — activity/queue monitoring uses StompJS + SockJS. Note the hardcoded socket URL in `ActvityReport.jsx` (an internal `http://.../ws` URL) — for new code prefer reading the URL from config and using `wss://`.

---

## 11. Known Risks & Tech Debt (Awareness Before You Touch Things)

### Security
- **⚠️ Plaintext password in `localStorage`** (`Ctopuplogin.jsx:345` writes it; `ChangePass.jsx:42` reads it). Do not extend this; remove if you touch this area. Store credentials server-side only (HTTP-only cookies / short-lived tokens).
- **Client-side-only authorization is bypassable.** All permission flags live in `localStorage`. Real security must be enforced at the API layer.
- Hardcoded internal WebSocket URL over plain `http://` in `ActvityReport.jsx`.
- External dependency on `api.ipify.org` in a couple of download flows.

### Quality
- Very large components: `Sidebar.jsx` (~2,500 lines), `DrealerCreation.jsx` (~1,800), `App.js` (~1,300), `DenominationConfig.jsx` (~1,000), `Ctopuplogin.jsx` (~1,000). Refactor carefully — these carry a lot of business logic.
- 100+ `console.log` statements, some logging request/user payloads.
- **Dead/duplicate code:** `ExitConfirmation.jsx` (fully commented), `Baseurl.js` (commented), duplicate `AddTable.jsx` files (one mock-data, one TanStack Query), committed `.zip` files in `UserManagement/`.
- No TypeScript / PropTypes; fragile `localStorage.xxx.replace()` calls without null-checks can crash.
- Unused deps: `axios`, `mdbreact`, multiple overlapping chart libraries.
- The only test (`src/App.test.js`) is the CRA template and does not match the rendered app.

### Architecture
- No shared service layer or reusable fetch hooks (except `denominationService.js`).
- No lazy loading; single large bundle.
- Ad-hoc state; permissions read straight from `localStorage` during render.

---

## 12. Deployment Cheatsheet

- **Dockerfile** is multi-stage: build with `node:20-alpine`, then serve static `build/` with `nginx:alpine`.
- **nginx.conf** does SPA fallback (`try_files ... /index.html`) and serves `config.json` with no-cache.
- Build output is committed to `build/` in the repo.

```bash
# build & run locally via docker
docker build -t ctopup-scm .
docker run -p 80:80 ctopup-scm

# or build the front-end only
npm run build      # outputs to build/
```

---

## 13. Postman Collections

Under `postman/` there are two Postman API collections covering the **Commission**, **User**, **Dealer** and **Plan** APIs. They are the best reference for endpoint signatures (request/response shapes) when working on those modules.

---

## 14. Suggested On-boarding Path

1. Read `README.md` (overview) and this KT doc.
2. Open `public/config.json` and `src/ConfigLoader.jsx` — learn the endpoints.
3. Walk `src/index.js` → `src/App.js` → `LoginPage/Ctopuplogin.jsx` to see the auth/route wiring.
4. Read `privateRoutes.js` + `Sidebar.jsx` to understand permissions.
5. Pick one small module (e.g. `Denomination` or `TransactionStatus`) and trace the OTP-gated fetch pattern end-to-end.
6. Make a small change (e.g. add a route/menu item) and verify with `npm start`.

---

## End Credits

**Prepared by:** Pavan Kalyan Reddy

*Generated from a codebase analysis of `ctopupSCMupated`.*
