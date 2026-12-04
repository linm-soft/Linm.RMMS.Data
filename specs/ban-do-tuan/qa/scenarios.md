# QA — Scenarios — ban-do-tuan

| Field | Value |
|-------|-------|
| feature | `ban-do-tuan` |
| status | **failed** |
| e2eQa | ON · `yarn e2e-qa-mobile` **×1** |
| taskId | `task_344a98f3` |
| method | e2e runtime · yarn e2e-qa-mobile · Maestro ON |
| iosDevice | iPhone 17 Pro Max (target) |
| androidDevice | Pixel_2 emulator (not reached) |
| bundleId | `com.drvn.rmms` (expected) |
| packageName | `org.linmsoft.rmms` |
| writtenAt | `2026-11-18T20:06:51.000Z` |
| verdict | **FAIL** · DoR **not PASS** · **cấm** re-run CLI/Maestro/xcodebuild/assemble |

## VERIFY GATE (prior Dev)

| Gate | Result |
|------|--------|
| iOS `xcodegen` + `xcodebuild` | **PASS** (prior Dev) |
| Android `assembleDebug` | **PASS** (prior Dev) |
| BFF `dotnet build` | **PASS** (prior Dev) |
| API `:5101` + Mobile.Bff `:5202` health | **UP** (200) |

## Device AC

| ID | Expect | Result |
|----|--------|--------|
| AC-BDT-01 | Hub → `#sc-ban-do-tuan` | **FAIL** — iOS sim launch abort trước Maestro |
| AC-BDT-02..13 | Map chrome BDT-00..11 | **BLOCKED** — no capture |
| AC-BDT-OUT | Cấm invent API / Fit / OSM | **N/A** (runtime not reached) |

## Maestro

| Flow | Path | Result |
|------|------|--------|
| iOS | e2e runtime simctl | **FAIL** — see Root cause |
| Android | emulator | **SKIP** — aborted after iOS launch fail |

## E2E steps (CLI ×1)

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | health BFF |
| A11-LAUNCH | A11 | **FAIL** | simctl launch |
| A9-LOGIN | A9 · P10 | **SKIP** | — |
| A3-CORE | A3 · A11 | **SKIP** | no PNG |
| P6-CORE | P6 · P11 | **SKIP** | no PNG |
| P6-CORE-2 | P6 | **SKIP** | no PNG |

CLI JSON: `ok=false` · `outDir=…/qa/screens` (empty) · `storeDir=…/qa/store/ban-do-tuan`

## Root cause

```
simctl launch FAIL: An error was encountered processing the command
(domain=FBSOpenApplicationServiceErrorDomain, code=4):
Simulator device failed to launch org.linmsoft.rmms.
```

- Runtime attempted iOS launch with **Android** package id `org.linmsoft.rmms` instead of iOS `com.drvn.rmms`.
- Screens dir empty · store has no case PNGs.
- **GAP-QA-E2E-01** / bundleId mismatch — fix outside this task; **cấm** CLI lần 2.

## Visual align (post-CLI)

| Check | Result |
|-------|--------|
| iOS `#sc-ban-do-tuan` vs demo | **BLOCKED** — no A3-CORE PNG |
| Android `#sc-ban-do-tuan` vs demo | **BLOCKED** — no P6-CORE PNG |
| Must open (blocking) | **1** — sim launch / bundleId |
| Vision skipped | **yes** (no CORE capture) |

## Docker note

- `docker compose up -d` WebService rebuild hit NuGet GitHub auth (NU1301) — non-blocking: local `RMMS.Service.Api` :5101 + `RMMS.Mobile.Bff` :5202 already **200**.
- **cấm** `taskkill`/`Stop-Process` yarn|node worker (**GAP-QA-E2E-KILL-01**).

## Handoff

- Worker: **skip** Pending capture (default) · enqueue **review code**.
- Re-run capture only từ Pending capture khi queue xong + bundleId fixed.
- Queue: **not** `completed` (DoR FAIL).

## Scope

Slug `ban-do-tuan` only · map-only · **cấm** mfeStdUrl / start:std · peer `patrol-map` shared_action out of invent.
