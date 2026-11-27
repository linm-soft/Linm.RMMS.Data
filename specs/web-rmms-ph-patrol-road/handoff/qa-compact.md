# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-patrol-road
packKind: list
role: qa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T09:02:30.000Z
taskId: task_a3a2b01c
contentHash: sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb
changeScope: edit_page
formPattern: Mobile List(+Detail RO) ≤430
formType: phone-list-detail-ro
autoApprove: ON
e2eQa: ON
qa_confirm: approve

## Decisions
- changeScope: edit_page · packKind=list · DES-GRID/filter Kind B WAIVE phone
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · product `/cuc/tuan/tuan-duong` · twin `/hoat-dong/tuan/tuan-duong` · alias `/web-rmms-ph-patrol-road`
- Live: GET patrol/sessions?patrolType=Tuần đường + /{id} RO · **cấm** PhPatrolRoad*/ERP.* · write Out
- runtime: docker healthy · start:std reuse `:9301` · **cấm** GAP-QA-E2E-KILL-01
- stock yarn e2e-qa: PASS soft → `_capture_ph_patrol_road.mjs` PASS (twin Live)
- T-QA-LIST/HUB/TYP/DETAIL/TAB PASS · S0/S1/QA-20 PNG distinct · visual dump+luminance PASS
- soft: GAP-QA-DEEPLINK-CUC (`/cuc`+alias → `/m/tuan-duong` · twin stable)
- next: /agent-review · roleOnly stop (GAP-PKT-ROLE-01)
- **cấm** phase=done · ERP.*

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| hub.patrolRoad (field=road) | Button/Nav | S1 twin CTA · no road placeholder |
| list.search | Text/Search | S0 Live |
| list.row | ListRow RO | S0 50 rows |
| pager | Pager | S0 PH-05 |
| detail | Text RO | QA-20 · PH-10 |
| twin list/detail | same FE | S0/QA-20 path |
| auth.gate | Navigate next= | login OK · soft land `/m/*` |
| write / Kind B | — | WAIVE P1 |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01..05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC · DES-MOB-TABBAR · LAY-PAT
- screens: specs/web-rmms-ph-patrol-road/qa/screens/{S0,S1,QA-20}.png · manifest ok=true
- runtimeUrl=`http://localhost:9301/web-rmms-ph-patrol-road` · twin=`/hoat-dong/tuan/tuan-duong`
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/prototype/index.html
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- T-QA-LIST-01 · T-QA-HUB-01 · T-QA-TYP-01 · T-QA-DETAIL-01 · T-QA-TAB-01 PASS
- GET mobile-bff/api/v1/patrol/sessions · GET …/{id}
- entity/migration/BFF invent: none · BE KEEP · Step 4b SKIP

## UNCLEAR
- none blocking QA P1
- GAP-QA-DEEPLINK-CUC soft → Review

## Full paths (Read only if needed)
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/qa/scenarios.md
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/implement/web-rmms-ph-patrol-road.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/STATUS.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/handoff/dev-compact.md

## Handoff next
| Role | Do |
|------|----|
| review | findings · REVIEW-META · compact · **cấm** start từ task QA |

## Cấm
- ERP.* · phase=done · taskkill node/yarn rộng · start role khác · static-only PASS

<!-- compact schemaVersion=1 role=qa feature=web-rmms-ph-patrol-road taskId=task_a3a2b01c -->
