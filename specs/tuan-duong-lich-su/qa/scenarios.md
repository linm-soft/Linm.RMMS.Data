# QA — Scenarios — tuan-duong-lich-su (mobile list · Nhật ký tuần đường)

| Field | Value |
|-------|-------|
| feature | `tuan-duong-lich-su` |
| this role | `qa` · `/agent-qa-mobile` |
| status | **failed** |
| packKind | **`list`** |
| taskId | `task_0f8e9a54` |
| e2eQa | **ON** · `yarn e2e-qa-mobile` ×1 · `ios_test_phase=phase1_iphone` · **A4-IPAD DEFER** |
| store_qa | **run_store** (autoApprove=ON) · **skip capture** (CLI FAIL · Pending capture re-run) |
| e2e result | **ok:false** · `2026-11-20T11:05:43.000Z` |
| method | e2e runtime · yarn e2e-qa-mobile · **cấm** GenerateImage · **cấm** yarn start:std / mfeStdUrl · **cấm** re-run CLI/Maestro/xcodebuild/assemble |
| align | **BLOCKED** · no A3/P6 PNG · **cấm** visual Aligned claim |
| data | live-only target · GET BFF check-ins · **cấm** demoItems |
| updatedAt | `2026-11-20T11:06:00.000Z` |

**Scope:** slug `tuan-duong-lich-su` list `#sc-patrol-history` · DES-MOB-TDLS-LIST. **Cấm** sibling `tuan-duong-detail`.

## VERIFY GATE

| Gate | Result |
|------|--------|
| API :5101 + BFF :5202 docker healthy | **PASS** (A10-BFF) |
| iOS `xcodegen` / prior Dev VERIFY | **PASS** (prior `task_4fe8e2de`) |
| Android `assembleDebug` / prior Dev VERIFY | **PASS** (prior `task_4fe8e2de`) |
| Mobile.Bff `dotnet build` / prior Dev VERIFY | **PASS** (prior `task_4fe8e2de`) |
| `simctl launch org.linmsoft.rmms` | **FAIL** · FBSOpenApplicationServiceErrorDomain code=4 |
| Maestro iOS + Android | **SKIP** (blocked by launch) |
| `yarn e2e-qa-mobile` ×1 | **FAIL** · `ok:false` |

## Device AC

| ID | Expect | Result |
|----|--------|--------|
| QA-01 | Login → tab Tuần đường → **Nhật ký** (`quickLichSu`) → `#sc-patrol-history` | **FAIL** (app launch) |
| QA-02 | Title **Nhật ký tuần đường** · search · filter chip | **FAIL** (no CORE shot) |
| QA-03 | Live journal day→ca→points (or live empty) · **cấm** fake | **FAIL** |
| QA-04 | Filter sheet ≤62d · Apply | **FAIL** |
| QA-05 | Print disable when empty · local share | **FAIL** |
| QA-06 | Row → detail stub (`tuan-duong-detail` pending_confirm) | **FAIL** |
| AC-ERR | last-good Toast offline | **FAIL** |
| AC-KIT | dual cite peer · zones TDLS | **N/A** (code prior Dev) |

## Store Must

| Case | Store | Evidence | Result |
|------|-------|----------|--------|
| A11-LAUNCH | A11 | — | **FAIL** |
| A10-BFF | A10 · P11 | — | **PASS** |
| A9-LOGIN | A9 · P10 | — | **FAIL** |
| A3-CORE | A3 · A11 | — | **FAIL** |
| P6-CORE | P6 · P11 | — | **FAIL** |
| P6-CORE-2 | P6 | — | **FAIL** |
| A4-IPAD | A4 | **DEFER** Phase 1 | DEFER |

## Maestro

| Flow | Path | Result |
|------|------|--------|
| iOS | `qa/e2e/ios.yaml` | **SKIP** · sim launch FAIL before Maestro |
| Android | `qa/e2e/android.yaml` | **SKIP** · blocked · no adb at start |

## Gaps

| ID | Note | Block complete? |
|----|------|-----------------|
| GAP-QA-E2E-LAUNCH-01 | `simctl launch` FBSOpenApplicationServiceErrorDomain code=4 · bundle `org.linmsoft.rmms` | **yes** |
| GAP-MOB-TDLS-MAP-01 | docs sessions vs check-ins · **không** block QA re-run | no |

## E2E screenshots

CLI **FAIL** — no PNG under `qa/screens/`. Visual align **BLOCKED**. Re-run capture only from **Pending capture** when queue allows · **cấm** 2nd Maestro/xcodebuild in this task.

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | docker :5101/:5202 healthy |
| A11-LAUNCH | A11 | **FAIL** | — |
| A9-LOGIN | A9 · P10 | **FAIL** | — |
| A3-CORE | A3 · A11 | **FAIL** | — |
| P6-CORE | P6 · P11 | **FAIL** | — |
| P6-CORE-2 | P6 | **FAIL** | — |

## Verdict

**FAIL** · `ok:false` · stop · store_qa=skip · next: Pending capture re-run OR review-code enqueue (worker default) · **cấm** start `/agent-review-mobile` in this task (**GAP-PKT-ROLE-01**).
