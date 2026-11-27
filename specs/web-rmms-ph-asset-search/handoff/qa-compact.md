# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-asset-search
packKind: list
role: qa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T08:25:00.000Z
taskId: task_472f5acc
contentHash: sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2
changeScope: edit_page
formPattern: Mobile List(+Detail RO) ≤430
formType: phone-list-detail-ro
autoApprove: ON
e2eQa: ON
qa_confirm: approve

## Decisions
- changeScope: edit_page · packKind=list · DES-GRID/filter Kind B WAIVE phone
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · product `/cuc/tai-san/tra-cuu` · twin `/hoat-dong/tai-san/tra-cuu` · alias `/web-rmms-ph-asset-search`
- Live: GET road-assets + /{id} RO · **cấm** AssetSearch*/ERP.* · write Out
- runtime: docker healthy · start:std reuse `:9301` · **cấm** GAP-QA-E2E-KILL-01
- stock yarn e2e-qa: FAIL soft → `_capture_ph_asset_search.mjs` PASS
- T-QA-LIST/HUB/TYP/DETAIL/TAB PASS · S0/S1/QA-20 PNG distinct · visual Read PASS
- soft: GAP-QA-DEEPLINK-CUC (product deep-link flaky · twin stable)
- next: /agent-review · roleOnly stop (GAP-PKT-ROLE-01)
- **cấm** phase=done · ERP.*

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| hub.assetSearch | Button/Nav | S1 CTA · no placeholder |
| list.search | Text/Search | S0 Live |
| list.row | ListRow RO | S0 50 rows |
| pager | Pager | S0 PH-05 |
| detail | Text RO | QA-20 · pin map |
| twin list/detail | same FE | S0/QA-20 path |
| auth.gate | Navigate next= | login OK · soft land home |
| write / Kind B | — | WAIVE P1 |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01..05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC · DES-MOB-TABBAR
- screens: specs/web-rmms-ph-asset-search/qa/screens/{S0,S1,QA-20}.png · manifest ok=true
- runtimeUrl=`http://localhost:9301/web-rmms-ph-asset-search` · product=`/cuc/tai-san/tra-cuu`
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/prototype/index.html
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- T-QA-LIST-01 · T-QA-HUB-01 · T-QA-TYP-01 · T-QA-DETAIL-01 · T-QA-TAB-01 PASS
- GET mobile-bff/api/v1/asset/road-assets · GET …/{id}
- entity/migration/BFF invent: none · BE KEEP · Step 4b SKIP

## UNCLEAR
- none blocking QA P1
- GAP-QA-DEEPLINK-CUC soft → Review

## Full paths (Read only if needed)
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/qa/scenarios.md
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/implement/web-rmms-ph-asset-search.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/STATUS.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/handoff/dev-compact.md

## Handoff next
| Role | Do |
|------|----|
| review | findings · REVIEW-META · compact · **cấm** start từ task QA |

## Cấm
- ERP.* · phase=done · taskkill node/yarn rộng · start role khác · static-only PASS

<!-- compact schemaVersion=1 role=qa feature=web-rmms-ph-asset-search taskId=task_472f5acc -->
