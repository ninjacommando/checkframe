# Next.js Development Instructions

Follow these guidelines strictly when building Next.js applications.

## Core Principles

1. **Use App Router** (not Pages Router) for all new projects
2. **Default to Server Components** - only use Client Components when interactivity is required
3. **Follow file-based routing conventions** exactly as documented

## Project Structure (App Router)

```
app/
├── page.js           # Route UI (required for accessible routes)
├── layout.js         # Shared layout (inherits from parent)
├── loading.js        # Loading UI with React Suspense
├── error.js          # Error boundary
├── not-found.js      # Custom 404 UI
├── route.js          # API endpoints (Route Handlers)
└── [dynamic]/        # Dynamic segments with brackets
```

## Rendering Strategies

| Strategy | When to Use | Implementation |
|----------|-------------|----------------|
| **SSR** | Per-request dynamic data | Default Server Components |
| **SSG** | Static content | `fetch(..., { cache: 'force-cache' })` |
| **ISR** | Periodic updates | `fetch(..., { next: { revalidate: 3600 } })` |
| **CSR** | Interactive UI | Add `"use client"` directive |

## Data Fetching (App Router)

```javascript
// Server Component (default)
async function Page() {
  const data = await fetch('...', { cache: 'force-cache' }); // SSG
  const dynamic = await fetch('...', { cache: 'no-store' }); // SSR
  const revalidated = await fetch('...', { next: { revalidate: 3600 } }); // ISR
}
```

## Critical File Conventions

| File | Purpose |
|------|---------|
| `page.js` | Defines UI for a route |
| `layout.js` | Shared UI across routes (preserves state) |
| `loading.js` | Loading UI with React Suspense |
| `error.js` | Error boundary for route segments |
| `not-found.js` | Custom 404 UI |
| `route.js` | API endpoints |

## Directives

| Directive | Purpose |
|-----------|---------|
| `"use client"` | Mark component as Client Component |
| `"use server"` | Mark function as Server Action |

## Configuration (`next.config.js`)

```javascript
module.exports = {
  reactStrictMode: true,
  images: {
    domains: ['example.com'],
    formats: ['image/avif', 'image/webp'],
  },
}
```

## Best Practices

### Performance
- Use `next/image` for automatic optimization
- Use `next/font` for self-hosting fonts
- Implement streaming with Suspense
- Prefetch navigation with `next/link`

### Security
- Store secrets in Environment Variables
- Configure Content Security Policy
- Handle authentication properly

### Development
- Use TypeScript for type safety
- Set up ESLint for code quality
- Implement proper error handling

### Navigation

```javascript
import Link from 'next/link'
import { useRouter } from 'next/navigation'

// Prefer Link for navigation
<Link href="/about">About</Link>

// Programmatic navigation
const router = useRouter()
router.push('/dashboard')
```

## Dynamic Routes

| Pattern | Example | Matches |
|---------|---------|---------|
| `[id]` | `/app/blog/[id]/page.js` | `/blog/1`, `/blog/abc` |
| `[...slug]` | `/app/docs/[...slug]/page.js` | `/docs/a/b/c` |
| `[[...slug]]` | `/app/[[...slug]]/page.js` | `/`, `/a`, `/a/b` |

## Required Setup

1. Install: `npx create-next-app@latest`
2. Use App Router structure
3. Default to Server Components
4. Add `"use client"` only when needed (state, effects, event handlers)
