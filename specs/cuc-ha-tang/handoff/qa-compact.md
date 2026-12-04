# Handoff compact — qa

schemaVersion: 1
feature: cuc-ha-tang
packKind: sheet
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T13:40:00.000+07:00
taskId: task_de8c589c
autoApprove: ON
e2eQa: ON
contentHashPrior: sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d

## Decisions
- changeScope: new_page
- formPattern: N/A (sheet chart+rows · no submit)
- verdict: **FAIL**
- method: yarn e2e-qa-mobile ×1 · --ios-phase=phase1_iphone · --skip-start · bundle `com.drvn.rmms.store`
- A10-BFF: PASS · A11/A9/A3/P6/P6-2: FAIL early-stop (adb empty)
- PNG: none · visual align: SKIP (no CORE) · **cấm** PASS static
- store: incomplete · store_capture=skip · worker skip capture → Pending capture
- GAP: GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- mfeStdUrl: — (**cấm**)
- open questions: none
- next: queue failed → qa_fail_rollback · giữ Pixel_2 adb · **cấm** QA rerun CLI in this task

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | detail.title / Hạ tầng | NavTitle | not captured |
| chartHost | Biểu đồ | ChartHost | donut\|bars · not captured |
| chartCenter | sum km | Text | not captured |
| rowTitle / rowMeta / rowValue | rows[] | Text | not captured |
| emptyMiss | Chưa có sổ hạ tầng. | EmptyChrome | not captured |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | not captured |
| navBack | back | BackButton | not captured |

## Screens / zones (ids only)
- DES-MOB-CUC-HA-TANG `#sc-cuc-ha-tang` · data-testid=cuc-infra-detail
- zones: NAV · CHART · ROWS · EMPTY · ERROR · LOADING · tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/prototype/ios/index.html#sc-cuc-ha-tang
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/prototype/android/index.html#sc-cuc-ha-tang
- PNG paths: — (missing)

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+topic(+id)
- BFF: GET cuc/zones/{code}/infrastructure/{topic} · A10 PASS
- T-QA-E2E **FAIL** · T-IOS-SHT/T-AND-SHT prior confirmed
- AC: AC-SHT-01..10 · AC-OUT-01 — runtime not verified

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/qa/store/cuc-ha-tang/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/qa/store/cuc-ha-tang/manifest.json
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/STATUS.md
