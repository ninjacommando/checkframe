# Error Log & Lessons Learned

Documenting errors encountered, solutions applied, and lessons for future tasks.

---

## 2026-03-05: Next.js Installation - Turbopack WASM Compatibility

### Error 1: Template Cloning Failed
**Command:** `npm create cloudflare@latest -- checkframe-app --framework=next --platform=workers`

**Error:** Template cloning from GitHub timed out / failed

**Root Cause:** Network issues or GitHub rate limiting when cloning `github:opennextjs/opennextjs-cloudflare/create-cloudflare/next#main`

**Solution:** Used standard `create-next-app` and added Cloudflare configuration manually.

**Lesson:** 
- Have fallback approach ready when template-based setup fails
- Standard Next.js + manual OpenNext config is equally valid

---

### Error 2: Wrangler Configuration Placeholders
**Error:**
```
"compatibility_date" field should be a valid ISO-8601 date (YYYY-MM-DD), but got "<COMPATIBILITY_DATE>"
Expected "name" to be of type string... but got "<WORKER_NAME>"
```

**Root Cause:** Template `wrangler.jsonc` contained placeholder values that weren't replaced.

**Solution:** Manually updated `wrangler.jsonc`:
```json
{
  "name": "checkframe-app",
  "compatibility_date": "2024-01-01"
}
```

**Lesson:**
- Always validate generated config files for placeholder values
- Add config validation as a post-installation step

---

### Error 3: Turbopack WASM Bindings on Windows
**Error:**
```
⚠ Attempted to load @next/swc-win32-x64-msvc, but an error occurred: 
is not a valid Win32 application.
Error: `turbo.createProject` is not supported by the wasm bindings.
```

**Root Cause:** 
- Next.js 16 defaults to Turbopack with WASM bindings
- WASM bindings incompatible with native SWC on Windows
- Package `@next/swc-wasm-nodejs` was being used instead of native bindings

**Solution:**
```bash
npm uninstall @next/swc-wasm-nodejs
npm install @next/swc-win32-x64-msvc --save-optional
```

**Lesson:**
- On Windows, always prefer native SWC bindings over WASM
- Check `package.json` for WASM dependencies and replace with native alternatives
- Add Windows-specific dependency handling to installation checklist

---

### Error 4: Missing Cloudflare Package
**Error:**
```
Error [ERR_MODULE_NOT_FOUND]: Cannot find module 
'cloudflare/resources/queues/queues.mjs'
```

**Root Cause:** `@opennextjs/cloudflare` requires `cloudflare` package but it wasn't installed as a dependency.

**Solution:**
```bash
npm install cloudflare
```

**Lesson:**
- Check peer dependencies of `@opennextjs/cloudflare`
- Add `cloudflare` package to initial dependency installation
- Verify all required packages before running OpenNext build

---

## Summary: Improved Installation Process

### What Works Now ✅
```bash
# 1. Create Next.js app
npx create-next-app@latest my-app --typescript --tailwind --eslint --app --src-dir

# 2. Install OpenNext Cloudflare
npm install -D @opennextjs/cloudflare wrangler

# 3. Install native SWC bindings (Windows)
npm install @next/swc-win32-x64-msvc --save-optional

# 4. Install Cloudflare package
npm install cloudflare

# 5. Configure wrangler.jsonc (replace placeholders)

# 6. Build
npm run build
npx @opennextjs/cloudflare build
```

### Pre-Flight Checklist for Future Projects
- [ ] Check for WASM vs native bindings (Windows → native)
- [ ] Validate `wrangler.jsonc` has real values (not placeholders)
- [ ] Install `cloudflare` package explicitly
- [ ] Verify SWC bindings match platform
- [ ] Have fallback: standard Next.js + manual config if template fails

---

## Key Takeaways

1. **Template failures are common** - Always have manual setup path ready
2. **Windows compatibility** - Prefer native bindings over WASM
3. **Placeholder values** - Validate all generated configs
4. **Peer dependencies** - Check and install explicitly
5. **Document everything** - Build institutional knowledge for faster troubleshooting
