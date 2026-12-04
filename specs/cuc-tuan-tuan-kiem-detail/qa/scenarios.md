# QA — Scenarios — cuc-tuan-tuan-kiem-detail

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem-detail` |
| this role | `qa` · `/agent-qa-mobile` |
| status | **blocked** · verdict **FAIL** |
| packKind | **`sheet`** |
| taskId | `task_0244e1a9` |
| e2eQa | **ON** · `yarn e2e-qa-mobile` **1×** · `ios_test_phase=phase1_iphone` · **A4-IPAD DEFER** |
| store_qa | **run_store** · capture **skip** (CLI FAIL · no CORE PNG) |
| e2e result | **ok:false** · A10 **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (không chạy — simctl launch die) |
| method | e2e runtime · yarn e2e-qa-mobile · **cấm** GenerateImage · **cấm** yarn e2e-qa / start:std / mfeStdUrl · **cấm** CLI lần 2 |
| align | `/review-align-ux-ios-android` · **N/A** (thiếu CORE PNG `A3-CORE.png` / `P6-CORE.png`) |
| API / BFF | host listen **:5101** + **:5202** (docker Up healthy) |
| updatedAt | `2026-11-19T03:04:12.000Z` |

**Scope:** slug `cuc-tuan-tuan-kiem-detail` · `#sc-cuc-tuan-tuan-kiem-detail` · RO sheet GET `patrol/findings/{id}` · hide-null · PH-10. **Cấm** invent ERP.* / mfeStdUrl / write/recheck/pinMap.

## Verdict

**FAIL** · queue `failed` · next `qa_fail_rollback` · capture **skip** (default)

## VERIFY GATE

| Gate | Result |
|------|--------|
| API `:5101` healthy | **PASS** (docker Up · prior listen) |
| Mobile.Bff `:5202` healthy | **PASS** (A10-BFF) |
| iOS sim launch | **FAIL** · `simctl launch` `org.linmsoft.rmms` · FBSOpenApplicationServiceErrorDomain code=4 |
| Android emulator | **N/A** (CLI stop trước Android) |
| `yarn e2e-qa-mobile` CLI | **FAIL** · `ok: false` · **1 run only** · AI-AutoCode cwd |
| Visual Aligned (Read CORE) | **N/A** · thiếu CORE PNG · **GAP-MOB-E2E-VIS-01** |

## Device AC (slug only)

| ID | Scenario | Expect | Actual | Result |
|----|----------|--------|--------|--------|
| QA-01 | Cold start app | Login/guest readable | Không launch đc bundle | **FAIL** |
| QA-02 | Login → list → detail | Title Chi tiết phát hiện · fields RO | Không vào app | **FAIL** |
| QA-03 | Fields Mã/Loại/TT/Hạng mục… · hide-null | Khớp design-compact | Không harvest CORE | **FAIL** |
| QA-04 | Real BFF GET `patrol/findings/{id}` | Detail từ BFF | A10 listen OK · UI chưa chứng | **FAIL** (UI) |
| QA-05 | Empty/error/retry/loading PH-10 | Chrome đúng | Không PNG | **FAIL** |
| QA-06 | List row → push detail + Back | route_a | Không tới list/detail | **FAIL** |
| QA-TAB-01 | tabs:none | Không tab mới | Không chứng live | **FAIL** (cite) |

## Store Must × feature

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF :5202 health |
| A11-LAUNCH | A11 | **FAIL** | no PNG · simctl launch FAIL |
| A9-LOGIN | A9 · P10 | **FAIL** | not reached |
| A3-CORE | A3 · A11 | **FAIL** · GAP-QA-LAUNCH-01 | no PNG |
| P6-CORE | P6 · P11 | **FAIL** · GAP-QA-STORE-03 | no PNG · not reached |
| P6-CORE-2 | P6 | **FAIL** | no PNG |
| A4-IPAD | A4 | **DEFER** Phase 1 | — |

## E2E screenshots

method = `e2e runtime · yarn e2e-qa-mobile` · **1×** · cases `A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2` · cwd AI-AutoCode

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF | BFF :5202 listen | Health OK | **PASS** | — |
| A11-LAUNCH | Cold start iPhone | Guest/login readable | simctl launch FAIL `org.linmsoft.rmms` | **FAIL** | — |
| A9-LOGIN | Đăng nhập demo | Form → home | not reached | **FAIL** | — |
| A3-CORE | `#sc-cuc-tuan-tuan-kiem-detail` iPhone | Title + fields RO | not reached | **FAIL** · GAP-QA-LAUNCH-01 | — |
| P6-CORE | detail Android | Title + fields RO | not reached | **FAIL** · GAP-QA-STORE-03 | — |
| P6-CORE-2 | Fold 2 Android | Không đen | not reached | **FAIL** | — |

CLI root: `simctl launch FAIL` · domain=FBSOpenApplicationServiceErrorDomain code=4 · bundle `org.linmsoft.rmms` · no PNG under `qa/screens/` · **GAP-QA-LAUNCH-01** · **GAP-MOB-E2E-VIS-01**. **Cấm** CLI/Maestro/xcodebuild/assemble lần 2 trong task. **Cấm** kill worker (**GAP-QA-E2E-KILL-01**).

## Align UX (Read CORE)

| Check | Result | Notes |
|-------|--------|-------|
| A3-CORE vs `#sc-cuc-tuan-tuan-kiem-detail` iOS proto | **N/A** | thiếu CORE PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE vs Android proto | **N/A** | thiếu CORE PNG |
| End-user job Chi tiết phát hiện | **N/A** | chưa vào sheet RO · launch FAIL |
| A11/A9 visual | **N/A** | không PNG |

## Gaps

| Gap | Severity | Repro |
|-----|----------|-------|
| GAP-QA-LAUNCH-01 | Must | `simctl launch` FAIL `org.linmsoft.rmms` · FBSOpenApplicationServiceErrorDomain code=4 · no A11/A3 PNG |
| GAP-QA-STORE-03 | Must | Android cases not reached · no P6 PNG |
| GAP-MOB-E2E-VIS-01 | Must | Không CORE PNG → **cấm** visual Aligned |

## Notes

- Prior Dev dual PH-10 + builds PASS · Step 4b N/A · **không** re-claim Dev.
- Twin `hoat-dong-tuan-tuan-kiem-detail` pending_confirm · **cấm** auto-start.
- Capture **skipped** after CLI FAIL · Pending capture khi queue xong (install/boot đúng bundle store `com.drvn.rmms.store` rồi re-QA · **cấm** re-run in this task).
- Packet cases không kèm `--bundle-id/--package-name` → CLI default `org.linmsoft.rmms` · launch die.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
