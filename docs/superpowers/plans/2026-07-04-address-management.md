# Address Management Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the address management list and add/edit pages into a unified mobile UI while preserving all existing APIs, navigation behavior, and backend-controlled field visibility.

**Architecture:** Keep the existing uni-app page boundaries and request flow, but rewrite the template and CSS structure for the four address pages. Script changes stay minimal and focused on display formatting helpers and preserving existing request payloads and address-selection callbacks.

**Tech Stack:** uni-app, Vue SFC, existing project request wrapper, page-local CSS

---

### Task 1: Map Existing Address Page Responsibilities

**Files:**
- Modify: `docs/superpowers/plans/2026-07-04-address-management.md`
- Reference: `subPackage/pages/address/reciveaddress/reciveaddress.vue`
- Reference: `subPackage/pages/address/sendaddress/sendaddress.vue`
- Reference: `subPackage/pages/address/add_reciveaddress/add_reciveaddress.vue`
- Reference: `subPackage/pages/address/add_sendaddress/add_sendaddress.vue`

- [ ] Step 1: Confirm the four page entry files and current API endpoints.
- [ ] Step 2: List which interactions must remain unchanged: load, select, edit, delete, set default, save, country select, detail preload.
- [ ] Step 3: Verify backend-controlled field sources for receive and send forms.

### Task 2: Redesign Receive Address List Page

**Files:**
- Modify: `subPackage/pages/address/reciveaddress/reciveaddress.vue`
- Modify: `subPackage/pages/address/reciveaddress/reciveaddress.css`

- [ ] Step 1: Rewrite the template to include title block, tab switch, safety notice, card list, empty state, and fixed CTA.
- [ ] Step 2: Add small formatting helpers for address text and visible meta tags without changing API usage.
- [ ] Step 3: Restyle the page CSS to the new mobile card layout.
- [ ] Step 4: Recheck address-selection mode logic and default-address actions.

### Task 3: Redesign Send Address List Page

**Files:**
- Modify: `subPackage/pages/address/sendaddress/sendaddress.vue`
- Modify: `subPackage/pages/address/sendaddress/sendaddress.css`

- [ ] Step 1: Mirror the new receive list structure for send addresses.
- [ ] Step 2: Keep send-address API calls unchanged while updating display helpers.
- [ ] Step 3: Restyle CSS to match the unified design language.
- [ ] Step 4: Recheck address-selection mode logic and default-address actions.

### Task 4: Redesign Receive Address Add/Edit Page

**Files:**
- Modify: `subPackage/pages/address/add_reciveaddress/add_reciveaddress.vue`
- Modify: `subPackage/pages/address/add_reciveaddress/add_reciveaddress.css`

- [ ] Step 1: Rebuild the template into grouped, card-style form sections.
- [ ] Step 2: Keep all existing input bindings and backend-controlled `v-if` field switches.
- [ ] Step 3: Preserve add/edit request payloads and validation rules.
- [ ] Step 4: Restyle the page CSS with grouped fields and fixed save button.

### Task 5: Redesign Send Address Add/Edit Page

**Files:**
- Modify: `subPackage/pages/address/add_sendaddress/add_sendaddress.vue`
- Modify: `subPackage/pages/address/add_sendaddress/add_sendaddress.css`

- [ ] Step 1: Rebuild the template into the same grouped form system as receive.
- [ ] Step 2: Keep all existing send-form bindings, `v-if` field switches, and payload behavior.
- [ ] Step 3: Preserve add/edit validation rules and detail preload logic.
- [ ] Step 4: Restyle CSS to match the unified visual system.

### Task 6: Verify Address Flow Safety

**Files:**
- Reference: `pages.json`
- Search: `subPackage/pages/address`

- [ ] Step 1: Search for address-page route usage and confirm paths remain unchanged.
- [ ] Step 2: Run a targeted syntax or lint-style check if available in the project.
- [ ] Step 3: Review each modified page for accidental API or field-name drift.
- [ ] Step 4: Summarize residual risks if runtime verification cannot be fully executed.
