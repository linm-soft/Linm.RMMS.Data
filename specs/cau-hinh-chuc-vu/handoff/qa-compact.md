# Handoff compact — qa

schemaVersion: 1
feature: cau-hinh-chuc-vu
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T18:48:45.000Z
taskId: task_66270184
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
analyHash: sha256:chuc-vu-analy-20261119a
bffContentHash: sha256:chuc-vu-bff-20261119a

## Decisions
- changeScope: new_page (sheet list+in-page form · web ChucVuConfigPage SSOT · **cấm** Kind B / Master / ERP.*)
- formPattern: search list + add/edit form
- e2eQa: ON · yarn e2e-qa-mobile **1 run HARD** · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- verdict: **FAIL** · ok:false · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (adb empty tại CLI · early-stop)
- align: blocked (no CORE PNG · cấm PASS visual)
- capture: **skipped** (default) · Pending capture khi queue xong
- open questions: none
- next: **cấm** completed · queue **failed** · review code (chain) · **cấm** re-run CLI trong task · re-QA từ Pending capture sau ổn định Pixel_2 adb

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| A10-BFF | BFF :5202 | PASS |
| A11-LAUNCH | cold start iOS | FAIL · blocked |
| A9-LOGIN | demo login | FAIL · blocked |
| A3-CORE | iOS `#chucVuPage` | FAIL · no PNG |
| P6-CORE | Android sheet | FAIL · GAP-QA-E2E-MOB-02 |
| P6-CORE-2 | Android fold | FAIL · no PNG |

## Screens / zones (ids only)
- DES-MOB-CHUC-VU · RG-02 · `#chucVuPage` · `#listPane` · `#formPane` · Me `#meChucVu`
- PNG: **none** under `qa/screens/`
- e2e yaml: `qa/e2e/ios.yaml` · `qa/e2e/android.yaml`
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/ios/index.html
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/android/index.html
- mfeStdUrl=cấm · peerStdUrl= —

## API / tasks (ids only)
- API-01..04 GET/POST/PUT integration/job-titles (+ init-data)
- T-QA-CV-01: **fail**
- T-IOS-CV / T-AND-CV: prior Dev PASS (không re-claim)

## VERIFY
- e2e-qa-mobile: **FAIL** (no emulator adb)
- BFF/API listen: PASS (:5101 · :5202)
- iOS/Android compile: prior Dev PASS

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/qa/store/cau-hinh-chuc-vu/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/qa/store/cau-hinh-chuc-vu/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/STATUS.md
