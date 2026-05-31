# Arch AI Blueprint Forge

Arch AI Blueprint Forge is a public React and TypeScript prototype for designing, inspecting, and presenting cloud architecture diagrams. It demonstrates a portfolio-safe architecture workspace with a multi-cloud component palette, editable React Flow canvas, dashboard surfaces, templates, and AI-assisted review UI.

This repository is intentionally frontend-only. It does not include production credentials, private product code, or live infrastructure integrations.

## Product Snapshot

| Area | What It Shows |
| --- | --- |
| Architecture canvas | Interactive React Flow workspace with cloud service nodes, regions, VPCs, subnets, edges, controls, and minimap navigation. |
| Multi-cloud planning | AWS, Azure, and Google Cloud component palette for diagramming cloud systems. |
| AI-assisted review | UI patterns for architecture analysis, assistant guidance, and export-oriented review workflows. |
| Product surfaces | Dashboard, templates, documentation, pricing, login, signup, and supporting pages. |
| Design system | Tailwind CSS, shadcn/ui primitives, Lucide icons, and componentized editor panels. |

## Tech Stack

- React 18
- TypeScript
- Vite 8
- React Flow
- Tailwind CSS
- shadcn/ui
- Radix UI
- Lucide React

## Repository Structure

```text
src/
  components/
    editor/        Diagram editor panels, canvas controls, and custom nodes
    ui/            Reusable shadcn/ui primitives
  hooks/           Shared UI hooks
  lib/             Utility helpers
  pages/           Route-level product and dashboard screens
public/            Static assets
```

## Local Development

```bash
npm install
npm run dev
```

The dev server binds to localhost only:

```text
http://127.0.0.1:8080
```

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
npm run check
```

## Environment

No secrets are required for the public prototype. Use `.env.example` only as a placeholder for future public-safe configuration.

Never commit `.env`, API keys, cloud credentials, OAuth secrets, service-role keys, or private infrastructure endpoints.

## Security Notes

- No production auth, database, or cloud account access is included.
- Demo login/signup screens are UI-only and should not be treated as production authentication.
- The Vite dev server is restricted to localhost to avoid exposing local files over the network.
- Dependency updates are tracked through Dependabot and CI.
- Report security concerns privately through the process in [SECURITY.md](SECURITY.md).

## CI

GitHub Actions validates linting, TypeScript, and production builds on pull requests and pushes to `main`.

## Portfolio Context

This project is part of Apurv Sheldiya's public AI product portfolio. It is meant to demonstrate product thinking, architecture tooling UX, frontend structure, and secure public-repo hygiene without exposing private or production systems.
