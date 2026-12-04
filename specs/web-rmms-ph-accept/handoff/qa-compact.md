# Handoff compact — qa

schemaVersion: 1
feature: web-rmms-ph-accept
packKind: list
role: qa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T10:12:00.000Z
taskId: task_83db554d
contentHash: sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5
changeScope: edit_page
formPattern: Mobile List(+Detail RO) ≤430
formType: phone-list-detail-ro
autoApprove: ON
e2eQa: ON
qa_confirm: approve

## Decisions
- changeScope: edit_page · packKind=list · DES-GRID/filter Kind B WAIVE phone
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · product `/cuc/nghiem-thu/danh-sach` · twin `/hoat-dong/nghiem-thu/danh-sach` · alias `/web-rmms-ph-accept`
- Live: GET patrol/nghiem-thu?search&page&pageSize + {id} RO · **cấm** PhAccept*/ERP.* · write Out · acceptPay Out
- runtime: docker healthy · start:std reuse `:9301` · **cấm** GAP-QA-E2E-KILL-01
- stock yarn e2e-qa: PASS soft → `_capture_ph_accept.mjs` PASS (S0/S1/QA-20 hard)
- T-QA-LIST/HUB/TYP/TAB/AUTH/DETAIL PASS · S0/S1/QA-20 PNG distinct
- soft: GAP-QA-DEEPLINK-CUC (`/m/...`) · post-login `/m/tuan-duong`
- next: /agent-review · roleOnly stop (GAP-PKT-ROLE-01)
- **cấm** phase=done · ERP.*

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| hub.accept (field=accept) | Button/Nav | S1 twin CTA · no placeholder |
| hub.pay | — | OUT placeholder S1 |
| list.search | Text/Search | S0 Live |
| list.row | ListRow RO | S0 6 Live rows + pager |
| detail | Text RO | QA-20 NT-20260929-0004 |
| twin list/detail | same FE | S0/QA-20 path |
| auth.gate | Navigate next= | login OK · soft land `/m/*` |
| write / Kind B | — | WAIVE P1 |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01..05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC · DES-MOB-TABBAR · LAY-NT
- screens: specs/web-rmms-ph-accept/qa/screens/{S0,S1,QA-20}.png · manifest ok=true
- runtimeUrl=`http://localhost:9301/web-rmms-ph-accept` · twin=`/hoat-dong/nghiem-thu/danh-sach`
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/prototype/index.html
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- T-QA-LIST-01 · T-QA-HUB-01 · T-QA-TYP-01 · T-QA-TAB-01 · T-QA-AUTH-01 · T-QA-DETAIL-01 PASS
- GET …/patrol/nghiem-thu · GET …/{id}
- entity/migration/BFF invent: none · BE KEEP · Step 4b SKIP

## UNCLEAR
- none blocking QA P1
- GAP-QA-DEEPLINK-CUC soft → Review

## Full paths (Read only if needed)
- scenarios: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/qa/scenarios.md
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/implement/web-rmms-ph-accept.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/STATUS.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/handoff/dev-compact.md

## Handoff next
| Role | Do |
|------|----|
| review | findings · REVIEW-META · compact · **cấm** start từ task QA |

## Cấm
- ERP.* · phase=done · taskkill node/yarn rộng · start role khác · static-only PASS

<!-- compact schemaVersion=1 role=qa feature=web-rmms-ph-accept taskId=task_83db554d -->
