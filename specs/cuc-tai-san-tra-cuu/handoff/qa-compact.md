# Handoff compact — qa

schemaVersion: 1
feature: cuc-tai-san-tra-cuu
packKind: list
role: qa
status: blocked
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T21:59:20.000Z
taskId: task_4840d292
contentHash: sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0
autoApprove: ON
e2eQa: ON

## Decisions
- changeScope: new_page (list RO · `#sc-cuc-tai-san-tra-cuu`)
- formPattern: N/A
- e2eQa: ON · yarn e2e-qa-mobile --ios-phase=phase1_iphone · **1 run HARD**
- bundleId/package: `com.drvn.rmms.store` (flags)
- verdict: **FAIL** · ok:false · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01
- align: blocked (no A3/P6 CORE PNG · cấm PASS visual)
- open questions: none
- qa_fail_rollback: board Pending capture — post-login `sc-home` (iOS) + Android login chrome `"Đăng nhập"` sau clearState · **cấm** re-run trong task
- next: **cấm** completed · queue failed · review blocked · store_capture=skip

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | PASS · PNG 1320×2868 |
| A9-LOGIN | demo login form | PASS PNG · Maestro sc-home FAIL |
| A3-CORE | iOS `#sc-cuc-tai-san-tra-cuu` | FAIL · no PNG |
| P6-CORE | Android list | FAIL · no PNG |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- `#sc-cuc-tai-san-tra-cuu` · DES-MOB-ASSET-SEARCH-LIST · PH-01..05
- PNG: A11-LAUNCH · A9-LOGIN only · **no** A3-CORE / P6-CORE
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu

## API / tasks (ids only)
- FormMode↔API: List RO → GET `asset/road-assets` · host API/BFF listen
- T-QA-ASSET-SEARCH-LIST: **fail**
- T-IOS/AND-ASSET-SEARCH-LIST: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · exit 1)
- BFF docker :5202 healthy · API :5101 healthy
- iOS/Android compile: prior Dev PASS
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/qa/store/cuc-tai-san-tra-cuu/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/qa/store/cuc-tai-san-tra-cuu/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu/STATUS.md

<!-- compact schemaVersion=1 role=qa feature=cuc-tai-san-tra-cuu taskId=task_4840d292 -->
