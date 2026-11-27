# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-accept
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5
writtenAt: 2026-11-14T10:20:00.000Z
taskId: task_9317c85d
autoApprove: ON
devSlash: /agent-dev
mfeStdUrl: http://localhost:9301/web-rmms-ph-accept
mfeStdRoute: /web-rmms-ph-accept
productRoute: /cuc/nghiem-thu/danh-sach
peerStdUrl: http://localhost:9301/web-rmms-ph-accept

## Decisions
- changeScope: edit_page · Mobile List(+Detail RO) ≤430 · Kind B/DES-GRID N/A
- FE: hub acceptList+Sub wire · alias→product · twin list · auth next= · toast no alert
- Live: GET patrol/nghiem-thu?search&page&pageSize · GET {id} RO
- BE: wire-only · reuse NghiemThu · Step4b **none** · DOMAIN-MAP Patrol · **cấm** PhAccept*/ERP.*
- Build: yarn build PASS · dotnet build slnx PASS
- e2e/start:std: skipped (queued QA)
- Leave: acceptPay · bare /nghiem-thu from hub · Field CAM write
- next: /agent-qa* · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.accept | acceptList/Sub | Button/Nav | → list · placeholder removed |
| hub.twin | same | Button/Nav | /hoat-dong/nghiem-thu |
| hub.pay | acceptPay | — | OUT placeholder |
| list.search | search | Text/Search | API-01 ?search |
| list.row | code/route/status/result | ListRow RO | API-01 |
| pager | page | Pager | page/pageSize |
| detail | NghiemThuDto | Text RO | API-02 · hide-null |
| auth.gate | login | Navigate | next= product |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01..05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- mfeStdUrl= http://localhost:9301/web-rmms-ph-accept
- product= /cuc/nghiem-thu/danh-sach · /:id · twin=/hoat-dong/nghiem-thu/danh-sach

## API / tasks (ids only)
- GET mobile-bff/api/v1/patrol/nghiem-thu · GET …/{id}
- T-HUB..T-PARITY **done** · AC-G01..G10 ready QA
- T-QA-* pending QA

## Debt
- none P1 · E2E → QA · acceptPay Out

## UNCLEAR
- none · GAP-PH-ROUTE-ALIAS closed · DOMAIN-MAP resolved

## Full paths (Read only if needed)
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/implement/web-rmms-ph-accept.md
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/task/web-rmms-ph-accept.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/STATUS.md
