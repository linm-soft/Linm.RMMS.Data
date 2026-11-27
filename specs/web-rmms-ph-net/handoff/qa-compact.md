# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-net
packKind: list
role: qa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T04:52:00.000Z
taskId: task_d2c0b3e4
contentHash: sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e
changeScope: edit_page
formPattern: Mobile List(+Detail RO) ≤430
formType: phone-list-detail-ro
autoApprove: ON
e2eQa: ON
qa_confirm: approve

## Decisions
- changeScope: edit_page · packKind=list · DES-GRID/filter Kind B WAIVE phone
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · product `/cuc/mang-luoi` · alias `/web-rmms-ph-net`
- runtime: docker healthy `:5111`/`:5202` · start:std reuse `:9301` · **cấm** GAP-QA-E2E-KILL-01
- stock yarn e2e-qa: FAIL soft (API `:5101` gate · S0 BLANK) → `_capture_ph_net.mjs` PASS
- T-QA-LIST/TYP/TAB PASS · S0/S1/QA-20 PNG distinct · Live road-routes RO
- fix: `foreignRolePath` allow `/cuc/mang-luoi*` (was kick → `/tuan-duong`) · `phNet/endpoint` type · IncidentList readonly push HMR
- soft: Live segment row code/name `-` · double header shell+page detail
- next: /agent-review · roleOnly stop (GAP-PKT-ROLE-01)
- **cấm** phase=done · ERP.*

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| hub.net | Button/Nav | QA-20 PASS PH-HUB |
| list.search/row/pager | Text/Search+ListRow | S0 PASS Live |
| detail.* | Text RO | S1 PASS |
| empty/error | Empty+retry | not hit (data present) |
| auth.gate | Navigate next= | login then stay mang-luoi |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- screens: specs/web-rmms-ph-net/qa/screens/{S0,S1,QA-20}.png · manifest ok=true
- runtimeUrl=`http://localhost:9301/web-rmms-ph-net` · product=`/cuc/mang-luoi`
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/prototype/index.html
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- T-QA-LIST-01 · T-QA-TYP-01 · T-QA-TAB-01 PASS · e2e runtime not static-only
- GET mobile-bff …/integration/road-routes* RO · write OUT
- entity/migration none · BE KEEP

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/qa/scenarios.md
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/implement/web-rmms-ph-net.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/STATUS.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/handoff/dev-compact.md

## Handoff next
| Role | Do |
|------|----|
| review | findings · REVIEW-META · compact · **cấm** start từ task QA |

## Cấm
- ERP.* · phase=done · taskkill node/yarn rộng · start role khác · static-only PASS

<!-- compact schemaVersion=1 role=qa feature=web-rmms-ph-net taskId=task_d2c0b3e4 -->
