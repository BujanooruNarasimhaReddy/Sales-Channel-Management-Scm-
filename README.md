# c-topup — Sales Channel Management (SCM) GUI

Client-side React single-page application for managing a telecom recharging / SIM distribution business. It is the Sales Channel Management (SCM) interface for BSNL / Pyro Holdings, covering dealer & franchise creation, wallet and stock management, commission configuration, plan / number setup, bulk operations, reporting, invoice generation, and SIM inventory.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 18 (`react-scripts` 5, Create React App) |
| Routing | React Router DOM 6 |
| State | React Redux 9, TanStack React Query, React Context (OTP), local `useState`/`useEffect` |
| UI | Bootstrap 5.3, react-bootstrap, Font Awesome, material-react-table |
| Charts | ApexCharts, Chart.js, Recharts, CanvasJS |
| Realtime | StompJS + SockJS (WebSocket activity monitoring) |
| Data access | Native `fetch()` (Axios is declared but not used) |
| Export | xlsx (Excel), jspdf-autotable (PDF) |
| Build / Deploy | Create React App → Docker (nginx) |

## Features / Business Modules

- **Authentication** — multi-step login (HRMS ID + username + password) with OTP verification via registered mobile; idle-timeout logout (300s); logout-on-tab-close.
- **Dealer Management** — dealer/franchise creation, modification, status, hierarchy/tree view.
- **Wallet Management** — wallet adjustments, dealer stock movement, stock purge operations.
- **User Management** — user creation, permissions, status, password changes.
- **Commission Configuration** — prepaid (FRC/OTF), postpaid, landline, MNP, CBP, FRC/STV, and bulk commission file operations.
- **Plan & Number Configuration** — plans, denominations, MNP, number series.
- **Bulk Recharge** — bulk recharge operations and reports.
- **Reporting** — transactions, wallet, user activity, VAREP reports.
- **Invoice Management** — deferred invoice operations and commission tracking.
- **SIM Inventory** — SIM sale upload, inventory, SIM upgrade, CAF connection approval.
- **Other modules** — E-Auction, Topup Reversal, Transaction Status, Pending Clearance, Pyro In-Reconciliation, FOS creation/approval.

## Project Structure

```
ctopupSCMupated/
├── Dockerfile              # Multi-stage build (node:20-alpine → nginx:alpine)
├── nginx.conf              # Nginx config (SPA fallback, no-cache for config.json)
├── package.json            # App dependencies & scripts
├── postman/                # Postman API collections (Commission, User, Dealer & Plan)
├── public/
│   └── config.json         # Runtime config: backend API endpoint URLs
├── build/                  # Production build output
└── src/
    ├── index.js            # App entry point
    ├── App.js              # Central routing, auth gate, idle timeout, layout shell
    ├── ConfigLoader.jsx    # Central config / API URL loader
    ├── services/
    │   └── denominationService.js
    └── components/
        ├── LoginPage/      # Ctopuplogin.jsx — login + OTP + permissions
        ├── Sidebar/        # Navigation; all permission-driven menu logic
        ├── Header/         # Header with user menu / logout
        ├── privateRoutes.js# Route-level permission guard
        ├── DealerManagement/
        ├── WalletManagement/
        ├── UserManagement/
        ├── Commission/     # + Prepaid/Postpaid/Landline/MNP/FRC/CBP commission dirs
        ├── Plan&NumberConfiguration/
        ├── BulkRecharge/
        ├── VarepReports/
        ├── SimUpgrade/     # + CAF, FOS, FMTCreation, SimInventory, Simsaleupload
        ├── InvoiceManagement/
        ├── Denomination/
        ├── Otp/            # Global OTP context
        └── common/         # ErrorBoundary, MessagePopup
```

Routing lives centrally in `src/App.js` (~85 routes) with `PrivateRoute` gating based on permission keys stored in `localStorage` (e.g. `dealer_permissions`, `wallet_permissions`). `src/components/Sidebar/Sidebar.jsx` conditionally shows menu items from the same keys.

## Prerequisites

- Node.js 20 (matches the Docker build stage)
- npm

## Setup & Local Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm start

# Run tests (interactive watch mode)
npm test

# Build for production (outputs to build/, sourcemaps disabled)
npm run build
```

## Configuration

All backend endpoints are externalized into `public/config.json`, served fresh at runtime so operations can point the app at different environments without rebuilding. The file contains ~20 API URLs across multiple microservices:

- Main API gateway (e.g. `https://scmgui.pyrogroup.com`)
- Commission-based APIs (e.g. `https://scmcommissions.pyrogroup.com`)
- Data-migration endpoint (e.g. `.../ctopup-data-migration`)

There is currently **no `.env`** setup; configuration is expected to live in `config.json`. If you need environment-specific values, update `config.json` per target environment (nginx is configured to serve it without caching).

## Deployment

Deployment uses a multi-stage Docker build:

1. **Build stage** — `node:20-alpine` runs `npm run build`.
2. **Serve stage** — `nginx:alpine` serves the static `build/` output.

`nginx.conf` provides SPA fallback to `index.html` and disables caching for `config.json`.

```bash
# Example
docker build -t ctopup-scm .
```

## Scripts Reference

| Script | Description |
| --- | --- |
| `npm start` | Run in development mode with hot reload |
| `npm test` | Launch the Jest test runner in watch mode |
| `npm run build` | Build production bundle to `build/` (`GENERATE_SOURCEMAP=false`) |
| `npm run eject` | Eject from Create React App (one-way, irreversible) |

## Security & Best-Practice Recommendations

The following are known concerns identified during code review and should be addressed before production hardening:

1. **Plaintext password in localStorage** — `Ctopuplogin.jsx` stores `loginRequest.password` in `localStorage`, which is later read in `ChangePass.jsx`. Credentials should not be persisted client-side at all; prefer HTTP-only cookies or short-lived tokens.
2. **Client-side authorization is bypassable** — route and menu gating in `privateRoutes.js` / `Sidebar.jsx` checks `localStorage` permission keys. Any user can set these in the devtools. **All authorization must also be enforced server-side.**
3. **Hardcoded internal WebSocket URL** — `ActvityReport.jsx` uses a hardcoded `http://` socket URL. Move it into `config.json` and use `wss://` (secure WebSocket).
4. **Insecure HTTP WebSocket** — the activity stream should use TLS (wss), not plain http.
5. **External dependency** — `LandlineCommissionDownload.jsx` calls `https://api.ipify.org`; avoid relying on third-party services.
6. **Console logging** — there are 100+ `console.log` statements including request/user payloads; gate these or remove them for production.
7. **DevTools/right-click disabling** is security theater and does not protect server-side resources.

## Known Issues / Tech Debt

- **Monolithic components** — `Sidebar.jsx` (~2,500 lines), `DrealerCreation.jsx` (~1,800), `App.js` (~1,300), `DenominationConfig.jsx` (~1,000), `Ctopuplogin.jsx` (~1,000). Consider splitting into focused components.
- **Minimal tests** — `src/App.test.js` is the default CRA template test and no longer matches the rendered app; there is no meaningful business-logic coverage.
- **Dead / duplicate code** — commented-out files (`ExitConfirmation.jsx`, `Baseurl.js`), duplicate `AddTable.jsx` implementations (old mock-data vs TanStack Query), and committed `.zip` files in `UserManagement/`.
- **No type safety** — no TypeScript or PropTypes; many `localStorage` reads call `.replace()` without null-checks (crash risk).
- **Unused dependencies** — `axios`, `mdbreact`, and multiple overlapping chart libraries appear to be dead weight.
- **No lazy loading / code splitting** — the full app ships in a single bundle despite many routes.
- **Ad-hoc data fetching** — repeated raw `fetch()` calls, OTP flows, and error/loading handling across 80+ components instead of a shared service layer or hooks.
- **Environment config** — production API endpoints are versioned in `public/config.json`; consider a runtime-injectable or `.env`-based approach if that is a concern.

## Recommended Next Steps

1. Remove plaintext password storage and enforce authorization server-side (highest priority).
2. Centralize the WebSocket URL and switch to `wss://`.
3. Adopt a consistent data-fetching layer (React Query / custom hooks) for OTP, loading, and error states.
4. Add route-level lazy loading to reduce the initial bundle.
5. Split the largest components and remove dead/duplicate code and unused dependencies.
6. Write meaningful tests for core business logic.
