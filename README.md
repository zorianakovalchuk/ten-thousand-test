# Google Forms Lite (Monorepo)

Simplified Google Forms clone (create forms, fill forms, view responses) built as a **monorepo**:

- `client/`: React + TypeScript + Redux Toolkit + RTK Query (GraphQL) + React Router + Tailwind
- `server/`: Node.js + Apollo GraphQL server with **in-memory** storage (no DB)

## Requirements

- Node.js (recommended: latest LTS)
- npm

## Install

From the repository root:

```bash
npm install
```

## Development

Run **client + server** concurrently:

```bash
npm run dev
```

- Client: `http://localhost:5173`
- GraphQL: `http://localhost:4000/graphql`

### Run individually

Client:

```bash
npm run dev --workspace=client
```

Server:

```bash
npm run dev --workspace=server
```

## Build

Build both workspaces:

```bash
npm run build
```

## GraphQL code generation (client)

Operations live in `client/src/graphql/operations.graphql`.

Generate RTK Query hooks/types:

```bash
npm run codegen --workspace=client
```

## Tests (Vitest)

Client tests:

```bash
npm run test:run --workspace=client
```

Server tests:

```bash
npm run test:run --workspace=server
```

Watch mode:

```bash
npm test --workspace=client
npm test --workspace=server
```

## App routes

- `/` — list all forms
- `/forms/new` — create a form
- `/forms/:id/edit` — edit a form (optional enhancement)
- `/forms/:id/fill` — fill a form and submit a response
- `/forms/:id/responses` — view responses for a form

