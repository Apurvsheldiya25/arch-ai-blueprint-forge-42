# Architecture Notes

Arch AI Blueprint Forge is organized as a static frontend prototype with route-level pages and a focused diagram editor area.

## Frontend Layers

| Layer | Path | Purpose |
| --- | --- | --- |
| Routes | `src/pages` | Product, dashboard, documentation, account, and editor entry screens. |
| Editor | `src/components/editor` | Diagram canvas, sidebars, node renderers, properties, assistant, analysis, and controls. |
| UI primitives | `src/components/ui` | shadcn/ui components used across the product. |
| Hooks | `src/hooks` | Shared UI hooks. |
| Utilities | `src/lib` | Shared helper functions. |

## Data Model

The current prototype uses client-side demo state. Production architecture would require:

- Authenticated users and workspaces
- Server-side diagram persistence
- Role-based access controls
- Audit logging for architecture changes
- Secure AI review endpoints that do not expose provider secrets to the browser

## Security Boundary

This repo is public and frontend-only. Any production backend, AI provider key, cloud credential, or private customer data must live outside this repository.
