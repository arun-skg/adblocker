# Enterprise-Grade Ad Blocker for Chrome

An enterprise-ready, high-performance ad blocker extension built for Chrome Manifest V3. This project features a modular architecture, privacy-first design, and centralized management capabilities.

## 🚀 Key Features

- **High-Performance Blocking**: Built on Chrome's `declarativeNetRequest` (DNR) for minimal overhead and maximum privacy.
- **Modular Architecture**: Clean separation of concerns with dedicated packages for matching, parsing, and AI classification.
- **Enterprise Policy Management**: Support for Chrome Managed Policies, allowing administrators to lock configurations and enforce organization-wide rules.
- **AI-Assisted Filtering**: Local heuristic engine for detecting suspicious request patterns and zero-day trackers.
- **Cosmetic Filtering**: Powerful DOM mutation observation and CSS injection to hide ad placeholders.
- **Scriptlet Engine**: Secure injection of behavioral patches to bypass anti-adblockers and harden privacy.
- **Modern Tech Stack**: TypeScript, React, Vite, and pnpm workspaces.

## 🏗 Architecture Overview

The project is organized as a monorepo under `/apps` and `/packages`:

### Apps
- **`apps/extension`**: The Chrome extension source code (Manifest V3).
- **`apps/dashboard`**: Enterprise security operations dashboard for analytics and policy status.

### Core Packages
- **`packages/shared`**: Common types and domain interfaces.
- **`packages/core-engine`**: Orchestrates blocking logic and DNR rule generation.
- **`packages/rule-parser`**: High-performance parser for EasyList rule syntax.
- **`packages/filter-engine`**: Optimized in-memory matching engine using domain-mapped lookups.
- **`packages/cosmetic-engine`**: Handles CSS injection and DOM element hiding.
- **`packages/ai-engine`**: Heuristic-based classifier for suspicious request scoring.
- **`packages/policy-engine`**: Integration with `chrome.storage.managed` for enterprise governance.
- **`packages/scriptlets`**: Manages secure injection of privacy-enhancing scriptlets.

## 🛠 Getting Started

### Prerequisites
- Node.js >= 20.0.0
- pnpm >= 9.0.0

### Installation
```bash
# Install dependencies
pnpm install
```

### Development
```bash
# Start development server for the extension
pnpm --filter @enterprise-adblocker/extension dev

# Start development server for the dashboard
pnpm --filter @enterprise-adblocker/dashboard dev
```

### Build
```bash
# Build all packages and applications
pnpm build
```
The extension build will be available in `apps/extension/dist`.

### Testing
```bash
# Run the test suite
pnpm test
```

## 🛡 Security & Privacy

- **Zero-Trust**: No user browsing data is ever uploaded. All filtering and AI classification happen locally.
- **Secure Scriptlets**: Uses `chrome.scripting` for sandboxed and permission-scoped injection.
- **Signed Updates**: (Coming soon) Rule updates are signed and verified before ingestion.

## 🏢 Enterprise Deployment

1. **Build**: Run `pnpm build`.
2. **Distribute**: Pack the `apps/extension/dist` folder or deploy via Chrome Web Store Private Room.
3. **Configure**: Use the provided JSON schema to configure policies in the Google Admin Console.

## 📄 License
Enterprise Proprietary - All Rights Reserved
