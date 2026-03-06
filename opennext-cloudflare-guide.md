# OpenNext Cloudflare - Complete Guide

Comprehensive knowledge base from https://opennext.js.org/cloudflare

---

## What is OpenNext Cloudflare?

**@opennextjs/cloudflare** is an adapter that transforms Next.js build output to run on **Cloudflare Workers** using the **Node.js runtime**.

### Key Difference from Alternatives

| Tool | Runtime | Feature Support |
|------|---------|-----------------|
| **@opennextjs/cloudflare** | Node.js runtime | ✅ Full Next.js features |
| **@cloudflare/next-on-pages** | Edge runtime | ❌ Limited (Edge-only) |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Build & Transformation                        │
├─────────────────────────────────────────────────────────────────┤
│  Next.js App → npm run build → @opennextjs/cloudflare → Wrangler │
│                              ↓                                   │
│                    Cloudflare Workers                            │
└─────────────────────────────────────────────────────────────────┘
```

### Flow
1. **Build Phase**: Runs `package.json` build script → standard Next.js output
2. **Transformation Phase**: Converts to Cloudflare Workers-compatible format
3. **Deployment**: Local dev with Wrangler or deploy to Cloudflare

---

## Supported Next.js Versions

| Version | Status |
|---------|--------|
| Next.js 16 | ✅ All minor/patch versions |
| Next.js 15 | ✅ Latest minor versions |
| Next.js 14 | ✅ Latest minor (dropping Q1 2026) |

---

## Feature Support Matrix

| Feature | Support | Notes |
|---------|---------|-------|
| App Router | ✅ | Full support |
| Route Handlers | ✅ | Full support |
| Dynamic Routes | ✅ | Full support |
| SSG | ✅ | Static assets on edge |
| SSR | ✅ | Node.js runtime in Workers |
| ISR | ✅ | Revalidation queues + tag invalidation |
| Middleware | ✅ | Standard middleware only |
| Node Middleware (v15.2+) | ❌ | Not yet supported |
| Image Optimization | ✅ | Requires Cloudflare Images config |
| Partial Prerendering (PPR) | ✅ | Hybrid static/dynamic |
| Pages Router | ✅ | Legacy support |
| `after()` | ✅ | Background tasks |
| `use cache` | ✅ | Composable caching |
| Turbopack | ✅ | Faster builds |

---

## Setup & Deployment

### New Application

```bash
npm create cloudflare@latest -- my-next-app --framework=next --platform=workers
```

### Existing Next.js App

```bash
# Install adapter
npm install -D @opennextjs/cloudflare

# Build and transform
npx @opennextjs/cloudflare

# Deploy with Wrangler
npx wrangler deploy
```

### Local Development

```bash
npx wrangler dev
```

---

## Worker Size Limits

| Plan | Compressed Size Limit |
|------|----------------------|
| **Free** | 3 MiB (gzip) |
| **Paid** | 10 MiB (gzip) |

**Important**: Only **compressed/gzipped size** counts. Wrangler shows both:
```
Total Upload: 13833.20 KiB / gzip: 2295.89 KiB
```

---

## Caching Strategies

### ISR (Incremental Static Regeneration)
- Time-based revalidation (`next: { revalidate: 3600 }`)
- On-demand revalidation (`revalidatePath()`, `revalidateTag()`)
- Uses Durable Objects for cache management

### SSG (Static Site Generation)
- Pre-rendered at build time
- Served from Cloudflare's edge network

### Composable Caching (`use cache`)
- Fine-grained cache control
- Per-component caching directives

### Cache Bindings
- Cloudflare Cache API integration
- Custom caching logic in Route Handlers

---

## Middleware Support

| Type | Support |
|------|---------|
| Standard Middleware | ✅ |
| Node Middleware (Next.js 15.2+) | ❌ |

**Workaround**: Use standard Edge-compatible middleware instead of Node-specific APIs.

---

## Image Optimization

### Configuration Required
Next.js Image component works with **Cloudflare Images**:

```javascript
// next.config.js
module.exports = {
  images: {
    loader: 'custom',
    loaderFile: './cloudflare-image-loader.js',
  },
}
```

### Resources
- Guide: https://opennext.js.org/cloudflare/how-tos/image-optimization

---

## Known Issues

### 1. Durable Objects Build Warning

**Warning Message:**
```
▲ [WARNING] You have defined bindings to the following internal Durable Objects:
  - {"name":"NEXT_CACHE_DO_QUEUE","class_name":"DOQueueHandler"}
  - {"name":"NEXT_CACHE_DO_TAG","class_name":"DOShardedTagCache"}
  These will not work in local development, but they should work in production.
```

**Cause**: Internal caching Durable Objects aren't exported from your worker during build.

**Solution**: **Safe to ignore** - works correctly in production.

**For Local Testing**: Define DO in separate Worker with separate config file.

---

### 2. Windows Support

| Issue | Status |
|-------|--------|
| Full Windows support | ❌ Not guaranteed |
| Next.js tooling issues | ⚠️ Known problems |

**Recommended Workarounds:**
1. Use **WSL** (Windows Subsystem for Linux)
2. Use **Linux VM**
3. Use **CI/CD** (GitHub Actions on Linux/MacOS)

---

### 3. Node Middleware v15.2+

| Issue | Status |
|-------|--------|
| Node Middleware support | ❌ Not yet supported |

**Workaround**: Use standard Edge-compatible middleware.

---

## Troubleshooting

### Build Warnings About Durable Objects

**Steps:**
1. Verify warning matches expected format (DOQueueHandler, DOShardedTagCache)
2. Confirm build completes successfully
3. Deploy and test ISR/revalidation in production
4. Check Wrangler config for correct DO bindings if caching fails

### Worker Size Exceeds Limit

**Solutions:**
1. Optimize bundle (remove unused dependencies)
2. Enable compression
3. Upgrade to Paid plan (10 MiB limit)
4. Use dynamic imports for large components

### Image Optimization Fails

**Steps:**
1. Configure Cloudflare Images as loader
2. Verify Cloudflare Images binding in Wrangler config
3. Check image transformation API calls

---

## Best Practices

### Development
- [ ] Use Node.js runtime (not Edge) for full features
- [ ] Test locally with `wrangler dev`
- [ ] Windows users: Use WSL or CI/CD deployment
- [ ] Monitor compressed Worker size during development

### Production
- [ ] Monitor gzipped Worker size (stay within plan limits)
- [ ] Configure proper ISR revalidation strategies
- [ ] Use Cloudflare Images for optimization
- [ ] Keep Next.js updated (avoid v14 long-term)

### Architecture
- [ ] Leverage Cloudflare Bindings (D1, R2, KV, Cache)
- [ ] Use tag-based cache invalidation for efficiency
- [ ] Consider multi-worker setups for advanced scaling
- [ ] Implement proper error handling and logging

### Performance
- [ ] Enable Turbopack for faster builds
- [ ] Use ISR for content that updates periodically
- [ ] Leverage `use cache` for expensive computations
- [ ] Optimize dependencies to reduce bundle size

---

## Cloudflare Services Integration

| Service | Use Case |
|---------|----------|
| **D1** | Serverless SQL database |
| **R2** | Object storage (no egress fees) |
| **KV** | Global key-value storage |
| **Cache API** | Custom caching logic |
| **Durable Objects** | Stateful operations, ISR cache |
| **Workers AI** | Run AI models at edge |
| **Images** | Image optimization |

---

## Comparison: Deployment Options

| Platform | Pros | Cons |
|----------|------|------|
| **Vercel + Cloudflare** | Full Next.js support, optimal performance | Paying for overlapping features |
| **Cloudflare + OpenNext** | Cost-effective, no egress fees (R2), unified platform | Worker size limits, Windows limitations |
| **Self-hosted** | Full control | Infrastructure management required |

---

## Resources

- **GitHub**: https://github.com/opennextjs/opennextjs-cloudflare
- **Docs**: https://opennext.js.org/cloudflare
- **Discord**: https://discord.gg/opennextjs
- **CLI Package**: `@opennextjs/cloudflare`

---

## Quick Start Checklist

- [ ] Install: `npm create cloudflare@latest -- --framework=next --platform=workers`
- [ ] Configure: Set up D1/R2/KV bindings in `wrangler.toml`
- [ ] Build: Run `npx @opennextjs/cloudflare`
- [ ] Test Local: Run `npx wrangler dev`
- [ ] Deploy: Run `npx wrangler deploy`
- [ ] Verify: Test ISR, middleware, and image optimization in production
- [ ] Monitor: Check Worker size and performance metrics
