# Gemini Context Guide - HPMS FrontEnd

Welcome to **HPMS FrontEnd** (Hospital Patient Management System), part of the ViGo suite. This document provides project context, architecture details, commands, path aliases, code style, and developer guidelines for AI assistants (like Gemini) working on this codebase.

---

## 🛠️ Project Overview

- **Project Name:** HPMS FrontEnd (`hpms-front-end`)
- **Product Name:** ViGo / HPMS
- **Framework:** Angular 14 (TypeScript 4.6)
- **UI Framework:** VMware Clarity Design System (`@clr/angular`, `@clr/ui`, `@clr/icons`)
- **Desktop Packaging:** Electron (`electron`, `electron-packager`)
- **State & Async:** RxJS 6.6
- **Key Capabilities:** Hospital Management, In-Patient (IPD) & Out-Patient (OPD), Billing & Accounts, Ward & Bed Management, Inventory & Purchase Orders, Thermal Printing (`qz-tray`, `ng-thermal-print`), Barcode Scanning (`@zxing`), Data Tables (`Handsontable`), Analytics (`ApexCharts`), Report Generation (`pdfmake`, `exceljs`, `jspdf`, `html2canvas`), and AI LLM Provider Integrations (MCP, OpenAI, Anthropic, Gemini, Ollama).

---

## 🚀 Key Commands

### Development Server
```bash
npm start           # Run dev server via Angular CLI (http://localhost:4200)
npm run start-dev   # Run dev server with increased Node memory limit (10GB)
```

### Build Scripts
```bash
npm run build       # Standard Angular build
npm run build-dev   # Development build configuration
npm run build-prod  # Production build configuration
```

### Testing & Linting
```bash
npm test            # Run Karma unit tests
npm run lint        # Run ng lint (TSLint / ESLint)
npm run e2e         # Run Protractor end-to-end tests
```

### Desktop App (Electron)
```bash
npm run electron    # Build & launch Electron app
npm run execton-exe # Package Windows executable (.exe) via electron-packager
```

### Utility Scripts
```bash
npm run install:clean # Clean node_modules & lockfile, reinstall, and start app
```

---

## 📁 Project Architecture & Directory Structure

```
HpmsFrontEnd/
├── src/
│   ├── app-config.json       # App runtime configurations
│   ├── main.js               # Electron main process entry point
│   ├── main.ts               # Angular main entry point
│   ├── styles.scss           # Global styles and SCSS setup
│   ├── custom-form.scss      # Form specific SCSS styles
│   ├── environments/         # Environment configurations (environment.ts, environment.prod.ts)
│   ├── shared/               # Shared models, services, directives, and pipes
│   ├── reusables/            # Reusable UI components across feature modules
│   └── app-hpms/             # Main application root module and feature modules
│       ├── app.hpms.module.ts      # Core HPMS Angular Module
│       ├── app.hpms.routing.ts     # HPMS Root Routes
│       ├── app-accounts/           # Accounting & financial modules
│       ├── app-admin/              # System administration & user setup
│       ├── app-billing/            # Billing operations
│       ├── app-dashboard/          # Analytics & metrics dashboard
│       ├── app-hospital/           # Hospital master data & setup
│       ├── app-in-patient-management/ # IPD management
│       ├── app-inventory/          # Stock & inventory tracking
│       ├── app-layout/             # Navigation sidebar, header, layout shell
│       ├── app-mcp/                # MCP AI & LLM provider integrations
│       ├── app-patient-bill/       # Patient invoice & billing
│       ├── app-patient-routine-schedule/ # Appointments & schedules
│       ├── app-permission/         # Role-based permissions & RBAC
│       ├── app-purchase-order/     # Purchase orders & vendor items
│       ├── app-reports-designer/   # Custom reports design & generation
│       ├── app-terms-conditions/   # Terms & legal configuration
│       ├── app-ward-bed-management/ # Ward & bed management
│       ├── commons/                # Shared utilities & helpers
│       ├── constants/              # App-wide constants
│       └── services/               # Application-level HTTP services
```

---

## 🔗 Path Aliases (`tsconfig.json`)

Use the configured path aliases when importing modules instead of deep relative paths:

| Alias | Target Path |
|---|---|
| `@shared/*` | `src/shared/*` |
| `@reusables/*` | `src/reusables/*` |
| `@hpms/*` | `src/hpms/*` |
| `@environments/*` | `src/environments/*` |

---

## ⚙️ Environment & Configuration

Environment settings are defined in `src/environments/environment.ts` and `src/environments/environment.prod.ts`.
- Key properties include `productName`, `mcpServerUrl`, `ollamaUrl`, and `llmProviders` (OpenAI, Anthropic, Gemini).
- Local configuration is also driven by `src/app-config.json`.

---

## 📐 Coding Conventions & Guidelines

1. **Angular Components & Modules:**
   - Group new features under their respective sub-folders inside `src/app-hpms/`.
   - Register new components, directives, and pipes in `app.hpms.module.ts` or their feature module.
   - Use standard Angular selector naming conventions (`app-*` or feature specific prefixes).

2. **Styling & Layout:**
   - Follow VMware Clarity (`@clr/angular`) patterns for UI components (modals, datagrids, forms).
   - Leverage `src/styles.scss` and `custom-form.scss` for standard global styles.
   - Ensure component SCSS files utilize `responsive.mixin.scss` where applicable.

3. **State & Reactive Programming:**
   - Use RxJS observables and subscriptions cleanly. Always unsubscribe (e.g., using `takeUntil`, `SubSink`, or `unsubscribe()`) to avoid memory leaks.
   - Follow existing HTTP service patterns in `src/app-hpms/services/` for API requests.

4. **Hardware & Export Integrations:**
   - Thermal printing: Handled via `qz-tray` and `ng-thermal-print`.
   - PDF export: Use `pdfmake`, `jspdf`, `html2canvas`, or `html-to-pdfmake`.
   - Excel export: Use `exceljs` and `file-saver`.

5. **AI Assistant Guidelines:**
   - **Never guess paths or signatures:** Always check imports and existing declarations in `app.hpms.module.ts` and `app.hpms.routing.ts`.
   - **Preserve existing contracts:** Maintain backward compatibility for API services and shared components.
   - **Verify builds:** After making code modifications, test with `npm run build-dev` or `ng build`.
