# QA — Scenarios — tai-san-ai

> Status: **done** · `/agent-qa-mobile` · e2eQa=ON · task `task_81fe2ee0` · **verdict FAIL**  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · Maestro · sim **iPhone 17 Pro Max** + emulator **Pixel_2** · **cấm** `yarn e2e-qa` / `start:std` / GenerateImage / CLI×2

| | |
|--|--|
| Feature | `tai-san-ai` |
| Title | [Mobile] [Tài sản] -> Camera AI |
| Role | `qa` |
| packKind | `sheet` |
| iosPhase | `phase1_iphone` · **A4-IPAD DEFER** |
| demo | `linm-soft` / Auth docker seed |
| API / BFF | API `:5101` · Mobile.Bff `:5202` |
| e2e | **ok:false** · capturedAt `2026-11-19T22:41:40.999Z` |
| bundle | `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` |

## Device AC (slug `tai-san-ai` only)

| AC | Expect | Result | Evidence |
|----|--------|--------|----------|
| Launch | Guest / login chrome · 0 crash | **PASS** | ![A11-LAUNCH](screens/A11-LAUNCH.png) · 1320×2868 |
| BFF | Mobile.Bff listen `:5202` | **PASS** | A10-BFF |
| Login demo | form VI · seed Auth | **PASS** (shot) | ![A9-LOGIN](screens/A9-LOGIN.png) · 1320×2868 |
| Sheet `#sc-tai-san-ai` iOS | AA-01..AA-09 · SCORE ẩn · CTA Gửi+Hủy · **cấm** Confirm/Dismiss | **FAIL** | no A3-CORE · Maestro stop @ `sc-home` |
| Sheet `#sc-tai-san-ai` Android | Cùng zone · Pixel **1080×1920** | **FAIL** | no P6-CORE · Maestro stop @ `sc-home` |
| CTA fold Android | `#btn-send` + `#btn-cancel` | **FAIL** | no P6-CORE-2 |
| Entry hub | `#tile-ai` → `#sc-tai-san-ai` | **FAIL** | auto-gen flow ≠ hub tile-ai (went patrol path) |
| SCORE % detect | **cấm** Score% on detect | not proven | no CORE |
| Dual align | Read CORE vs demo `#sc-tai-san-ai` | **SKIP** | **cấm** PASS visual without CORE |

## Store Must × feature

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **PASS** | ![A11-LAUNCH](screens/A11-LAUNCH.png) |
| A9-LOGIN | A9 · P10 | **PASS** | ![A9-LOGIN](screens/A9-LOGIN.png) |
| A3-CORE | A3 · A11 | **FAIL** | GAP-QA-STORE-01 · no PNG |
| P6-CORE | P6 · P11 | **FAIL** | GAP-QA-STORE-03 · no PNG |
| P6-CORE-2 | P6 | **FAIL** | GAP-QA-STORE-03 · no PNG |

## Visual align (`/review-align-ux-ios-android`)

CLI **FAIL** ≠ visual. CORE PNG **missing** → visual **SKIP** · Must not scored · **cấm** Aligned.

| Zone | Demo | Live iOS | Live Android | Verdict |
|------|------|----------|--------------|---------|
| TopBar Camera AI / AA-01..09 | prototype `#sc-tai-san-ai` | — | — | **SKIP** |
| SCORE% detect | OUT | — | — | **SKIP** |

## VERIFY GATE

| Gate | Result |
|------|--------|
| iOS `xcodegen` + build dest **iPhone 17 Pro** | **PASS** (prior dev · **cấm** rebuild @QA) |
| Android `assembleDebug` | **PASS** (prior dev · `--skip-build`) |
| BFF `dotnet build` / listen `:5202` | **PASS** (A10) |
| `yarn e2e-qa-mobile` ×1 · cases A11,A10,A9,A3,P6,P6-2 · `ios-phase=phase1_iphone` | **FAIL** · `ok: false` |

## Gaps

| GAP | Note |
|-----|------|
| GAP-QA-STORE-01 | Maestro iOS FAIL · assert `sc-home` after login · no A3 harvest |
| GAP-QA-STORE-03 | Maestro Android FAIL · assert `sc-home` · no P6 harvest |
| GAP-MOB-E2E-VIS-01 | no CORE PNG → visual SKIP |
| GAP-QA-E2E-FLOW-01 | auto-gen `qa/e2e/ios.yaml` navigates patrol · **cần** hub `#tile-ai` → `#sc-tai-san-ai` (peer asset-ai) @ Pending capture |

## Notes

- CLI ×1 HARD · log `/tmp/e2e-qa-mobile-tai-san-ai.log` · **cấm** Maestro/xcodebuild/assemble lần 2.
- store_capture: **skip** (FAIL default) · worker → review · re-run capture only Pending capture.
- A4-IPAD **DEFER** Phase 1.
- mfeStdUrl / start:std: **none** · **cấm ERP.*** · SCORE ẩn detect (Design) not proven E2E.
- sibling HITL: `tai-san-ai-hitl` OUT slug.

## Handoff → Review

| Field | Value |
|-------|-------|
| phase_to | `review` |
| Next slash | `/agent-review-mobile` |
| store | `qa/store/tai-san-ai/` · CAPTURE.md |
| Chain this turn | **không** (roleOnly=`qa`) |
| queue | **failed** (DoR FAIL · **cấm** completed) |

---
<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
