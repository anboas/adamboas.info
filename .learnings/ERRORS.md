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

## [ERR-20261214-003] qpdf-validation

**Logged**: 2026-12-14T09:12:00-05:00
**Priority**: low
**Status**: resolved
**Area**: tests

### Summary
The preferred `qpdf --check` validation was unavailable on this host.

### Error
```
/bin/bash: qpdf: command not found
```

### Context
- Attempted structural checks on the compact and expanded resume PDFs.
- `pdfinfo`, `pdftotext`, page rasterization, and visual inspection were available.

### Suggested Fix
Use the installed Poppler tools plus visual page inspection when `qpdf` is unavailable, or install qpdf as part of the document-rendering toolchain.

### Metadata
- Reproducible: yes
- Related Files: public/files/adam-boas-resume.pdf, public/files/adam-boas-full-resume.pdf

### Resolution
- **Resolved**: 2026-12-14T09:12:00-05:00
- **Notes**: Validated page count, page size, extracted text, successful rasterization, and visual layout with installed tools.

---

## [ERR-20261214-002] career-update-playwright

**Logged**: 2026-12-14T09:09:00-05:00
**Priority**: low
**Status**: resolved
**Area**: tests

### Summary
The career regression test expected a combined current-role string that the profile page did not render.

### Error
```
expect(locator).toBeVisible() failed: element(s) not found
```

### Context
- The structured-data and experience table used the updated role from `src/data/resume.ts`.
- The profile's current-focus prose was still hardcoded with the old title and scope.

### Suggested Fix
Keep hardcoded profile positioning synchronized with canonical resume data and assert the intended visible positioning separately from structured data.

### Metadata
- Reproducible: yes
- Related Files: src/pages/profile/index.astro, src/data/resume.ts, tests/career-update.spec.ts

### Resolution
- **Resolved**: 2026-12-14T09:10:00-05:00
- **Notes**: Updated the profile positioning and corrected the visible-text assertion.

---

## [ERR-20261214-001] npm-run-pdf-full

**Logged**: 2026-12-14T09:05:00-05:00
**Priority**: low
**Status**: resolved
**Area**: config

### Summary
The isolated adamboas.com worktree did not have a local `node_modules`, so the full-resume PDF exporter could not import Playwright.

### Error
```
Error [ERR_MODULE_NOT_FOUND]: Cannot find package '@playwright/test'
```

### Context
- Attempted `npm run pdf:full` while updating the canonical resume PDFs.
- The primary repository already had the dependency tree installed.

### Suggested Fix
For clean worktrees, link the primary repository's installed `node_modules` before running repository-defined renderers and tests.

### Metadata
- Reproducible: yes
- Related Files: scripts/export-full-resume-pdf.mjs, package.json

### Resolution
- **Resolved**: 2026-12-14T09:06:00-05:00
- **Notes**: Linked the primary repository dependency tree into the isolated worktree and reran the exporter.

---
