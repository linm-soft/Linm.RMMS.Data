# QA — Scenarios — tai-san-ai-hitl

> Status: **done** · `/agent-qa-mobile` · e2eQa=ON · task `task_92f321db` · **verdict FAIL**  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · Maestro · **cấm** `yarn e2e-qa` / `start:std` / GenerateImage / CLI×2

| | |
|--|--|
| Feature | `tai-san-ai-hitl` |
| Title | [Mobile] [Tài sản] -> AI HITL |
| Role | `qa` |
| packKind | `sheet` |
| iosPhase | `phase1_iphone` · **A4-IPAD DEFER** |
| demo | `linm-soft` / Auth docker seed |
| API / BFF | API `:5101` · Mobile.Bff `:5202` |
| e2e | **ok:false** · capturedAt `2026-11-20T00:48:43.000Z` |
| bundle | default CLI `org.linmsoft.rmms` (launch FAIL) · peer PASS dùng `com.drvn.rmms.store` |

## Device AC (slug `tai-san-ai-hitl` only)

| AC | Expect | Result | Evidence |
|----|--------|--------|----------|
| Launch | App foreground · 0 crash | **FAIL** | simctl `org.linmsoft.rmms` FBSOpenApplicationServiceErrorDomain code=4 |
| BFF | Mobile.Bff listen `:5202` | **PASS** | A10-BFF |
| Login demo | form VI · seed Auth | **FAIL** | không chạy (stop sau A11) |
| Sheet `#sc-tai-san-ai-hitl` iOS | AA-10…14 · SCORE SHOW · pin · confirm/dismiss | **FAIL** | no A3-CORE |
| Sheet `#sc-tai-san-ai-hitl` Android | Cùng zone · Pixel **1080×1920** | **FAIL** | no P6-CORE |
| CTA fold Android | `#btn-confirm` + `#btn-dismiss` | **FAIL** | no P6-CORE-2 |
| Entry parent | detect ok → push `/tai-san/ai/hitl/:id` | **FAIL** | không launch |
| SCORE % HITL | SHOW pill RO · không gate CTA | not proven | no CORE |
| Dual align | Read CORE vs demo `#sc-tai-san-ai-hitl` | **SKIP** | **cấm** PASS visual without CORE |

## Store Must × feature

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | GAP-QA-E2E-MOB-01 · no PNG |
| A9-LOGIN | A9 · P10 | **FAIL** | không chạy |
| A3-CORE | A3 · A11 | **FAIL** | GAP-QA-STORE-01 · no PNG |
| P6-CORE | P6 · P11 | **FAIL** | GAP-QA-STORE-03 · no PNG |
| P6-CORE-2 | P6 | **FAIL** | GAP-QA-STORE-03 · no PNG |

## Visual align (`/review-align-ux-ios-android`)

CLI **FAIL** ≠ visual. CORE PNG **missing** → visual **SKIP** · Must not scored · **cấm** Aligned.

| Zone | Demo | Live iOS | Live Android | Verdict |
|------|------|----------|--------------|---------|
| TopBar HITL / AA-10…14 | prototype `#sc-tai-san-ai-hitl` | — | — | **SKIP** |
| SCORE SHOW pill | SHOW RO | — | — | **SKIP** |
| Map pin local | MapKit/GMaps · Note pinLocal | — | — | **SKIP** |
| Confirm / Dismiss | Primary + Danger | — | — | **SKIP** |

## VERIFY GATE

| Gate | Result |
|------|--------|
| iOS `xcodegen` + build dest **iPhone 17 Pro** | **PASS** (prior dev · **cấm** rebuild @QA) |
| Android `assembleDebug` | **PASS** (prior dev · **cấm** assemble ×2) |
| BFF `dotnet build` / listen `:5202` | **PASS** (A10) |
| API docker `:5101` | **PASS** (healthy) |
| `yarn e2e-qa-mobile` ×1 · cases A11,A10,A9,A3,P6,P6-2 | **FAIL** · `ok: false` |

## Gaps

| GAP | Severity | Notes |
|-----|----------|-------|
| GAP-QA-E2E-MOB-01 | block | simctl launch FAIL `org.linmsoft.rmms` code=4 · Pending capture dùng `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` |
| GAP-QA-STORE-01 | block | no A3-CORE PNG |
| GAP-QA-STORE-03 | block | no P6-CORE / P6-CORE-2 |
| GAP-MOB-E2E-VIS-01 | block | visual SKIP · **cấm** Aligned without CORE |

## Notes

- CLI JSON: `ok:false` · steps chỉ `A10-BFF=PASS` · error simctl launch `org.linmsoft.rmms`.
- **Cấm** rerun Maestro / xcodebuild / assemble trong task này.
- store_capture: **skip** (FAIL default) · worker → review / `qa_fail_rollback` · Pending capture khi queue xong.
- **Cấm** kill worker (GAP-QA-E2E-KILL-01 avoided).
- Next: queue **failed** · handoff `/agent-review-mobile` · **không** `completed` @ FAIL.
