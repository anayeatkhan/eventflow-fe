# EventFlow — Frontend

> **Next.js 16 · React 19 · TypeScript · Tailwind CSS v4**
> A modern, feature-based frontend for the EventFlow platform.

---

## Table of Contents

- [Getting Started](#getting-started)
- [Environment Setup](#environment-setup)
- [Scripts](#scripts)
- [Project Structure](#project-structure)
- [Architecture & Conventions](#architecture--conventions)
- [Feature Development Guide](#feature-development-guide)
- [Testing Guide](#testing-guide)
- [Code Quality](#code-quality)
- [Key Dependencies](#key-dependencies)

---

## Getting Started

### Prerequisites

| Tool    | Version |
| ------- | ------- |
| Node.js | `20+`   |
| npm     | `10+`   |

### First-time setup

```bash
# 1. Clone the repository
git clone <repo-url>
cd eventflow-fe

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Open .env.local and fill in the required values

# 4. Start the development server
npm run dev
```

The app will be available at **http://localhost:3000**

---

## Environment Setup

Never use `process.env` directly in code. All environment variables are validated at startup using Zod. Use the typed helpers instead:

```ts
// ✅ correct — public vars (safe in client + server)
import { clientEnv } from "@/lib/env.client";
const url = clientEnv.NEXT_PUBLIC_API_URL;

// ✅ correct — secret vars (server only)
import { serverEnv } from "@/lib/env.server";
const key = serverEnv.API_SECRET_KEY;

// ❌ never do this
const url = process.env.NEXT_PUBLIC_API_URL;
```

Copy `.env.example` to `.env.local` and fill in your values. **Never commit `.env.local`.**

```bash
# .env.example — all required variables are documented here
NEXT_PUBLIC_API_URL=http://localhost:8080
API_SECRET_KEY=
```

---

## Scripts

### Development

| Command         | Description                                  |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Start development server at `localhost:3000` |
| `npm run build` | Build for production                         |
| `npm run start` | Start production server                      |

### Code Quality

| Command                | Description                       |
| ---------------------- | --------------------------------- |
| `npm run type-check`   | TypeScript check without building |
| `npm run lint`         | Check for ESLint errors           |
| `npm run lint:fix`     | Auto-fix ESLint errors            |
| `npm run format`       | Format all files with Prettier    |
| `npm run format:check` | Check formatting without writing  |

### Testing

| Command                 | Description                            |
| ----------------------- | -------------------------------------- |
| `npm run test`          | Unit tests in watch mode               |
| `npm run test:run`      | Unit tests — run once and exit         |
| `npm run test:ui`       | Unit tests with Vitest UI              |
| `npm run test:coverage` | Unit tests with coverage report        |
| `npm run test:e2e`      | All E2E tests (auto-starts dev server) |
| `npm run test:e2e:auth` | E2E tests for auth feature only        |

---

## Project Structure

```
eventflow-fe/
├── e2e/                            # Playwright E2E tests
│   ├── auth.e2e.ts
│   └── tsconfig.json
│
├── public/                         # Static assets (images, fonts, icons)
│
├── src/
│   ├── app/                        # Next.js App Router — routing only
│   │   ├── sign-in/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/                 # Shared UI components
│   │   ├── common/                 # Generic reusable components (FormRow, Button…)
│   │   └── ui/                     # shadcn/ui generated — do not edit manually
│   │
│   ├── constants/                  # App-wide constants
│   │
│   ├── design-system/              # Design tokens and CVA variants
│   │   ├── tokens.ts
│   │   └── variants.ts
│   │
│   ├── features/                   # Feature modules — most work happens here
│   │   ├── auth/
│   │   │   ├── actions/            # Next.js server actions (run on the server)
│   │   │   ├── components/
│   │   │   │   └── __tests__/      # Unit tests live next to the component
│   │   │   ├── hooks/              # React Query hooks and feature-local state
│   │   │   ├── schemas/            # Zod schemas + inferred TypeScript types
│   │   │   └── types/              # Feature-specific TypeScript interfaces
│   │   │
│   │   └── bookings/               # Same structure as auth
│   │       ├── components/
│   │       ├── hooks/
│   │       ├── schemas/
│   │       └── types/
│   │
│   ├── hooks/                      # Hooks shared across multiple features
│   │
│   ├── lib/
│   │   ├── api/
│   │   │   ├── client/             # Browser-side API layer
│   │   │   │   ├── axios.ts        # Base public Axios instance
│   │   │   │   ├── auth-client.ts  # Axios instance for auth (withCredentials)
│   │   │   │   ├── auth-api.ts     # Auth API calls (login, refresh, logout)
│   │   │   │   ├── interceptors.ts # Token refresh and error interceptors
│   │   │   │   ├── queue.ts        # Request queue during token refresh
│   │   │   │   └── index.ts
│   │   │   ├── server/             # Server-side fetch wrapper
│   │   │   └── shared/             # Pure types/errors safe on both sides
│   │   ├── env.client.ts           # Validated NEXT_PUBLIC_* env vars
│   │   ├── env.server.ts           # Validated server-only env vars
│   │   └── utils.ts                # Shared utility functions
│   │
│   ├── providers/
│   │   └── query-provider.tsx      # TanStack Query provider
│   │
│   ├── store/                      # Zustand global state
│   │   └── app-store.ts
│   │
│   ├── tests/                      # Test utilities — not test files
│   │   ├── utils/
│   │   │   └── render.tsx          # Custom render wrapper with providers
│   │   └── setup.ts                # Global setup: jest-dom, cleanup, Next.js mocks
│   │
│   └── types/                      # Global TypeScript types
│       ├── api.ts
│       ├── common.ts
│       └── index.ts
│
├── .env.example                    # ✅ Committed — documents required variables
├── .env.local                      # ❌ Gitignored — your real values go here
├── playwright.config.ts
├── vitest.config.mts
├── tsconfig.json
└── tsconfig.test.json
```

---

## Architecture & Conventions

### The golden rule

> **`app/` is for routing only.**
> Pages should import from `features/` and compose them. No business logic, no API calls, no state in `app/`.

```tsx
// ✅ correct — page.tsx just composes
export default function SignInPage() {
  return <SignInForm>...</SignInForm>;
}

// ❌ wrong — logic does not belong in app/
export default function SignInPage() {
  const [data, setData] = useState(…);
  const res = await fetch(…);
  …
}
```

---

### Feature slice anatomy

Every feature follows this structure. Add only the folders you need:

```
features/<feature-name>/
├── actions/      → Next.js server actions — API calls, form submissions
├── components/   → React components + __tests__/ subfolder
├── hooks/        → useQuery / useMutation hooks and local state hooks
├── schemas/      → Zod schemas; export the schema AND the inferred DTO type
└── types/        → TypeScript interfaces specific to this feature
```

---

### When to put something where

| Situation                        | Where it goes                                               |
| -------------------------------- | ----------------------------------------------------------- |
| Used only in one feature         | Inside that feature's folder                                |
| Used in 2+ features              | Promote to `src/components/`, `src/hooks/`, or `src/types/` |
| Runs on the server (DB, secrets) | `features/<x>/actions/` or `lib/api/server/`                |
| HTTP call from the browser       | `lib/api/client/`                                           |
| Global app state                 | `store/`                                                    |
| Route / page                     | `app/`                                                      |

---

### Import alias

Always use `@/` — never use relative `../../` paths.

```ts
// ✅
import { SignInForm } from "@/features/auth/components/sign-in-form";

// ❌
import { SignInForm } from "../../../features/auth/components/sign-in-form";
```

---

### Server vs Client boundary

Next.js App Router components are **Server Components by default**. Add `"use client"` only when you need browser APIs, event handlers, or React state.

| File                         | Runs on                                          |
| ---------------------------- | ------------------------------------------------ |
| `app/layout.tsx`             | Server                                           |
| `app/page.tsx`               | Server                                           |
| `features/auth/actions/*.ts` | Server only — never import in client components  |
| `lib/api/server/`            | Server only                                      |
| `lib/api/client/`            | Browser only — never import in server components |
| `"use client"` components    | Browser                                          |

---

## Feature Development Guide

### Adding a new feature

```bash
# 1. Create the feature folder structure
mkdir -p src/features/my-feature/{actions,components/__tests__,hooks,schemas,types}

# 2. Create your Zod schema first — it defines the data contract
touch src/features/my-feature/schemas/my-feature.schema.ts

# 3. Create your server action
touch src/features/my-feature/actions/my-feature.action.ts

# 4. Create your component + test file
touch src/features/my-feature/components/my-feature-form.tsx
touch src/features/my-feature/components/__tests__/my-feature-form.test.tsx

# 5. Wire the page in app/
mkdir -p src/app/my-feature
touch src/app/my-feature/page.tsx
```

### Schema pattern

```ts
// schemas/my-feature.schema.ts
import { z } from "zod";

export const myFeatureSchema = z.object({
  name: z.string().min(1, "Name is required"),
});

// Always export the inferred type alongside the schema
export type MyFeatureDTO = z.infer<typeof myFeatureSchema>;
```

### Server action pattern

```ts
// actions/my-feature.action.ts
"use server";

import { myFeatureSchema } from "../schemas/my-feature.schema";

export async function myFeatureAction(data: unknown) {
  const parsed = myFeatureSchema.parse(data);
  // ... API call
}
```

---

## Testing Guide

### Unit tests (Vitest + React Testing Library)

- Test files live in `__tests__/` next to the component
- Use the custom `render` from `@/tests/utils/render` — it includes all providers
- Mock server actions with `vi.mock()` at the top of the test file

```tsx
// features/auth/components/__tests__/my-component.test.tsx
import { render, screen } from "@/tests/utils/render";
import MyComponent from "../my-component";

const mockMyAction = vi.fn();
vi.mock("@/features/auth/actions/my-feature.action", () => ({
  myFeatureAction: (...args: unknown[]) => mockMyAction(...args),
}));

it("renders correctly", () => {
  render(<MyComponent />);
  expect(screen.getByText("...")).toBeInTheDocument();
});
```

### E2E tests (Playwright)

- E2E test files live in `e2e/` at the root — never inside `src/`
- File naming convention: `<feature>.e2e.ts`
- The dev server starts automatically when you run `npm run test:e2e`

```ts
// e2e/my-feature.e2e.ts
import { expect, test } from "@playwright/test";

test.describe("My Feature", () => {
  test("does something", async ({ page }) => {
    await page.goto("/my-feature");
    await expect(page.getByText("...")).toBeVisible();
  });
});
```

### What to test where

| Scenario                                     | Unit test | E2E test |
| -------------------------------------------- | --------- | -------- |
| Component renders correctly                  | ✅        | —        |
| Form validation errors                       | ✅        | —        |
| Server action called with correct data       | ✅        | —        |
| Server error displayed                       | ✅        | —        |
| Loading / pending UI state                   | —         | ✅       |
| Full user journey (fill → submit → redirect) | —         | ✅       |

---

## Code Quality

### Before every commit

```bash
npm run type-check   # no TypeScript errors
npm run lint         # no ESLint errors
npm run format       # code is formatted
npm run test:run     # all unit tests pass
```

### ESLint + Prettier

The project enforces:

- Import sorting (`simple-import-sort`)
- No unused imports (`unused-imports`)
- Prettier formatting via ESLint (`eslint-plugin-prettier`)

Prettier runs automatically on save if you have the VS Code extension installed. Otherwise run `npm run format` manually.

### TypeScript

`strict: true` is enabled. Do not use `any` — use `unknown` and narrow it, or define a proper type.

```ts
// ❌
function handle(err: any) { ... }

// ✅
function handle(err: unknown) {
  if (err instanceof Error) console.error(err.message);
}
```

---

## Key Dependencies

| Package                  | Purpose                                                   |
| ------------------------ | --------------------------------------------------------- |
| `next@16`                | Framework — App Router, Server Components, server actions |
| `react@19`               | UI library                                                |
| `typescript`             | Type safety                                               |
| `tailwindcss@4`          | Utility-first CSS                                         |
| `@tanstack/react-query`  | Server state management (fetching, caching, mutations)    |
| `zustand`                | Client-side global state                                  |
| `react-hook-form`        | Form state management                                     |
| `zod`                    | Schema validation (forms, env vars, API responses)        |
| `axios`                  | HTTP client                                               |
| `lucide-react`           | Icon library                                              |
| `shadcn/ui`              | Accessible component primitives                           |
| `vitest`                 | Unit test runner                                          |
| `@testing-library/react` | Component testing utilities                               |
| `@playwright/test`       | E2E test framework                                        |

---

> **Questions?** Check the conventions above first. If still unsure, ask in the team channel before making assumptions — consistency matters more than speed.
