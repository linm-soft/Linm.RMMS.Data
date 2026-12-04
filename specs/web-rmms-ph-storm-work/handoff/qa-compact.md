# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-storm-work
packKind: list
role: qa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T12:02:00.000Z
taskId: task_392af7e6
contentHash: sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631
changeScope: edit_page
formPattern: Mobile hub placeholder ≤430
formType: phone-hub-placeholder
autoApprove: ON
e2eQa: ON
qa_confirm: approve

## Decisions
- changeScope: edit_page · packKind=list · DES-GRID/filter Kind B WAIVE phone
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · alias `/web-rmms-ph-storm-work` → hub-focus · product `/cuc/thien-tai?focus=stormWork` · twin `/hoat-dong/thien-tai`
- Live: none P1 · **cấm** StormWork*/ERP.* · write Out · list `/ung-pho` deferred · siblings OUT
- runtime: docker healthy · start:std reuse `:9301` · **cấm** GAP-QA-E2E-KILL-01
- stock yarn e2e-qa: PASS soft (S0 BLANK) → `_capture_ph_storm_work.mjs` PASS (S0/S1/QA-20 hard)
- T-QA-HUB/MOUNT/TYP/LABEL/AUTH/TAB/PARITY/NEG PASS · S0/S1/QA-20 PNG distinct
- soft: GAP-QA-DEEPLINK-CUC (alias/product → `/m/tuan-duong`) · twin stable
- next: /agent-review · roleOnly stop (GAP-PKT-ROLE-01)
- **cấm** phase=done · ERP.*

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| hub.work (field=work) | Placeholder | S0 focus=1 · S1 keep · no Nav |
| hub.workSub | Text RO | LOOKUP sub PASS |
| hub.placeholder | Text RO | «Chưa có màn hình.» |
| hub.doc/forecast/result | — | OUT sibling placeholder S1 |
| list.* | — | WAIVE deferred |
| auth.gate | Navigate next= | QA-20 `/m/dang-nhap?next=/cuc/thien-tai` |
| write / Kind B | — | WAIVE P1 |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · LAY-STORM · DES-MOB-TABBAR
- screens: specs/web-rmms-ph-storm-work/qa/screens/{S0,S1,QA-20}.png · manifest ok=true
- runtimeUrl=`http://localhost:9301/web-rmms-ph-storm-work` · twin=`/hoat-dong/thien-tai`
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/ui/prototype/index.html
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- T-QA-HUB-01 · T-QA-MOUNT-01 · T-QA-TYP-01 · T-QA-LABEL-01 · T-QA-AUTH-01 · T-QA-TAB-01 · T-QA-PARITY-01 · T-QA-NEG-01 PASS
- Live GET/Write: none · debt GAP-PH-STORM-WORK-API
- entity/migration/BFF invent: none · BE KEEP · Step 4b SKIP

## UNCLEAR
- none blocking QA P1
- GAP-QA-DEEPLINK-CUC soft → Review
- GAP-PH-STORM-WORK-API open non-blocking

## Full paths (Read only if needed)
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/qa/scenarios.md
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/implement/web-rmms-ph-storm-work.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/STATUS.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/handoff/dev-compact.md

## Handoff next
| Role | Do |
|------|----|
| review | findings · REVIEW-META · compact · **cấm** start từ task QA |

## Cấm
- ERP.* · phase=done · taskkill node/yarn rộng · start role khác · static-only PASS

<!-- compact schemaVersion=1 role=qa feature=web-rmms-ph-storm-work taskId=task_392af7e6 -->
