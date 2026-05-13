# Enterprise Ad Blocker Architecture

## Overview
This project is an enterprise-grade ad blocker built for Chrome Manifest V3. It features a modular architecture designed for performance, security, and manageability.

## Architecture
- **apps/extension**: The Chrome extension bundle.
- **apps/dashboard**: Enterprise management and reporting UI.
- **packages/core-engine**: Orchestrates blocking logic and DNR integration.
- **packages/rule-parser**: High-performance parser for EasyList format rules.
- **packages/filter-engine**: In-memory rule matching engine.
- **packages/cosmetic-engine**: Handles DOM mutation and CSS injection.
- **packages/ai-engine**: Heuristic and ML-based request classification.
- **packages/policy-engine**: Integration with Chrome Enterprise policies.
- **packages/scriptlets**: Safe scriptlet injection engine.

## Security
- **Strict CSP**: All scripts are sandboxed or enterprise-vetted.
- **Zero-Trust**: No data leaves the browser unless explicitly enabled by enterprise policy.
- **Manifest V3**: Uses `declarativeNetRequest` for performant and private blocking.

## Deployment
1. Build the project: `pnpm build`
2. Load `apps/extension` into Chrome.
3. Configure enterprise policies via Google Admin Console using the provided schema.
