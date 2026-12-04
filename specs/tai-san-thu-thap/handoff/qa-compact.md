# Handoff compact — qa

schemaVersion: 1
feature: tai-san-thu-thap
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T20:26:38.000Z
taskId: task_6289a14e
priorTaskId: task_130c2646
autoApprove: ON
e2eQa: ON
changeScope: new_page
formPattern: create (Pattern B)
contentHashPrior: sha256:tstt-ch-20261119a
contentHash: sha256:tstt-qa-fail-20261119a

## Decisions
- changeScope: new_page · sheet create Pattern B · POST Source=manual · **cấm** invent CollectController/Excel/media
- verdict: **FAIL**
- method: yarn e2e-qa-mobile ×1 · cases A11,A10,A9,A3,P6,P6-CORE-2 · **cấm** start:std / mfeStdUrl
- A10-BFF: PASS · A11-LAUNCH: FAIL (simctl org.linmsoft.rmms code=4 · installed com.drvn.rmms.store)
- PNG: none · visual align: SKIP (no CORE) · **cấm** PASS static
- store: incomplete · store_skip=cấm · worker skip capture → Pending capture
- GAP: GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01 · media GAP-MOB-ASSET-COLLECT-MEDIA-01 (non-block)
- mfeStdUrl: — (**cấm**)
- open questions: none
- next: queue failed → qa_fail_rollback / review · fix launch `--bundle-id=com.drvn.rmms.store` · **cấm** QA rerun CLI

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thêm tài sản thủ công | TopBar | not captured |
| name AC-02 | Tên tài sản | TextInput | not captured |
| type AC-03 | Loại tài sản | Select | not captured |
| route AC-04 | Tuyến đường | SearchInput | not captured |
| kmFrom/kmTo AC-05 | Km từ / đến | TextInput | not captured |
| status AC-06 | Tình trạng | Select | not captured |
| gps AC-07 | Vị trí định vị | Text RO | not captured |
| photos AC-08 | Ảnh (thiết bị) | PhotoRow | media GAP |
| btnSubmit AC-09 | Lưu | PrimaryButton | not captured |
| btnCancel AC-10 | Hủy | Secondary | not captured |
| errBanner / leave / guest | … | Banner / Modal / Empty | not captured |

## Screens / zones (ids only)
- DES-MOB-ASSET-COLLECT · `#sc-tai-san-thu-thap` · AC-02…AC-10 · errBanner · acGuestGate · leave-modal
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/ios/index.html#sc-tai-san-thu-thap
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/android/index.html#sc-tai-san-thu-thap
- PNG paths: — (missing)

## API / tasks (ids only)
- API: GET init-data/asset-types/road-routes/search · POST asset/road-assets Source=manual
- T-QA-TAI-SAN-THU-THAP **FAIL** · T-IOS/AND prior confirmed
- debt: media local P1 · capture Pending

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/qa/store/tai-san-thu-thap/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/qa/store/tai-san-thu-thap/manifest.json
- e2e log: /tmp/e2e-qa-mobile-tai-san-thu-thap.log
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Review | After QA fail · fix_gaps / qa_fail_rollback |
| QA re-run | Pending capture only · --bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store |

## Cấm
- ERP.* · invent API · mfeStdUrl · yarn start:std · QA CLI ×2 · PASS visual without PNG

<!-- compact schemaVersion=1 role=qa feature=tai-san-thu-thap taskId=task_6289a14e -->
