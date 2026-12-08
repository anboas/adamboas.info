# Errors

## [ERR-20261208-001] npm-run-typecheck

**Logged**: 2026-12-08T13:26:00-05:00
**Priority**: low
**Status**: resolved
**Area**: tests

### Summary
The adamboas.com repository does not define an `npm run typecheck` script.

### Error
```
npm error Missing script: "typecheck"
```

### Context
- Attempted after formatting the Run the Growth System release changes.
- The repository's real validation path is Astro production build, content/config lint, Playwright, agent endpoint/crawl checks, and course transcript overlap.

### Suggested Fix
Use the scripts declared in `package.json`; do not assume a standalone typecheck command exists.

### Metadata
- Reproducible: yes
- Related Files: package.json

### Resolution
- **Resolved**: 2026-12-08T13:26:00-05:00
- **Notes**: Switched immediately to the repository-defined validation gates.

---
