# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-asset-atgt
packKind: list
role: qa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T07:15:00.000Z
taskId: task_6436c6f3
contentHash: sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56
changeScope: edit_page
formPattern: Mobile hub placeholder ≤430
formType: phone-hub-placeholder
autoApprove: ON
e2eQa: ON
qa_confirm: approve

## Decisions
- changeScope: edit_page · packKind=list · DES-GRID/filter Kind B WAIVE phone hub
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · product `/cuc/tai-san?focus=assetAtgt` · alias `/web-rmms-ph-asset-atgt`
- twin: `/hoat-dong/tai-san` · **cấm** `/he-thong-atgt` · ≠ Safety `/cuc/atgt` · Live GET/Write none
- runtime: docker healthy `:5111` · start:std reuse `:9301` PID15232 · **cấm** GAP-QA-E2E-KILL-01
- stock yarn e2e-qa --skip-start: PASS · `_capture_ph_asset_atgt.mjs` PASS (authoritative)
- T-QA-HUB/TYP/TAB PASS · S0/S1/QA-20 PNG distinct · visual audit PASS
- open debt: GAP-PH-ASSET-TYPE-CODE / LIST-API → Live
- next: /agent-review · roleOnly stop (GAP-PKT-ROLE-01)
- **cấm** phase=done · ERP.*

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| hub.assetAtgt | Placeholder | S0 focus=1 · placeholder=1 · cấm Nav |
| hub.assetAtgtSub | Text RO | «(biển báo, hộ lan, ...)» |
| hub.placeholder | Text RO | «Chưa có màn hình.» all tiles |
| search | Placeholder | Tra cứu, thống kê tài sản |
| twin hub | Placeholder | QA-20 `/hoat-dong/tai-san` |
| list.* / write | — | WAIVE P1 deferred |
| auth.gate | Navigate next= | login then alias → hub |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · DES-MOB-TABBAR
- PH-LIST deferred
- screens: specs/web-rmms-ph-asset-atgt/qa/screens/{S0,S1,QA-20}.png · manifest ok=true
- runtimeUrl=`http://localhost:9301/web-rmms-ph-asset-atgt` · product=`/cuc/tai-san?focus=assetAtgt`
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/ui/prototype/index.html
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- T-QA-HUB-01 · T-QA-TYP-01 · T-QA-TAB-01 PASS · e2e runtime not static-only
- Live bind: none · cite only asset-types / road-assets
- entity/migration/BFF invent: none · BE KEEP · Step 4b SKIP

## UNCLEAR
- none blocking QA P1
- GAP-PH-* reopen when Live list

## Full paths (Read only if needed)
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/qa/scenarios.md
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/implement/web-rmms-ph-asset-atgt.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/STATUS.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/handoff/dev-compact.md

## Handoff next
| Role | Do |
|------|----|
| review | findings · REVIEW-META · compact · **cấm** start từ task QA |

## Cấm
- ERP.* · phase=done · taskkill node/yarn rộng · start role khác · static-only PASS

<!-- compact schemaVersion=1 role=qa feature=web-rmms-ph-asset-atgt taskId=task_6436c6f3 -->
