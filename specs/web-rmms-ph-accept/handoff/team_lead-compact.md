# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-ph-accept
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5
writtenAt: 2026-11-14T10:10:00.000Z
taskId: task_a2b2c8ac
changeScope: edit_page
autoApprove: ON
e2eQa: ON (queued qa only)
nextRole: dev

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) ≤430 · Kind B N/A
- route_confirm: mount_alias `/web-rmms-ph-accept` → `/cuc/nghiem-thu/danh-sach` · detail `/:id` · twin `/hoat-dong/nghiem-thu` nếu hàng
- Hub: 1 nút acceptList+Sub · bỏ placeholder · Nav product list · cấm acceptPay / bare old
- Live: GET patrol/nghiem-thu?search&page&pageSize + detail {id} RO · cấm invent PhAccept* · cấm write · cấm ERP.*/Web BFF
- Auth next=/cuc/nghiem-thu/danh-sach · public /cuc+hotline keep
- Labels: useFormOptions web-rmms-activity / LOOKUP acceptList+Sub
- T-*: T-HUB · T-MOUNT · T-LIST · T-DETAIL · T-AUTH · T-LABEL · T-NEG · T-PARITY
- GAP DOMAIN/ROUTE RESOLVED · Leave peer/old/write · API mới=none · migration=skip
- next: dev implement · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.accept | acceptList/Sub | Button/Nav | T-HUB · → /cuc/nghiem-thu/danh-sach |
| hub.twin | same | Button/Nav | twin nếu hàng |
| hub.pay | acceptPay | — | OUT |
| list.search | search | Text/Search | T-LIST Live GET |
| list.row | code/route/status/result | ListRow | RO + pager |
| detail | NghiemThuDto | Text RO | T-DETAIL GET {id} |
| auth.gate | login | Navigate | T-AUTH next= |
| empty/error | Empty+retry | Empty+Button | toast · cấm alert |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/prototype/index.html
- mfeStdUrl: http://localhost:9301/web-rmms-ph-accept
- productRoute: /cuc/nghiem-thu/danh-sach · /:id

## API / tasks (ids only)
- API-01 GET …/patrol/nghiem-thu?search&page&pageSize
- API-02 GET …/patrol/nghiem-thu/{id}
- T-HUB · T-MOUNT · T-LIST · T-DETAIL · T-AUTH · T-LABEL · T-NEG · T-PARITY
- AC-G01..G10 · Leave invent/write/acceptPay/KindB/bare-old

## UNCLEAR
- (none blocking) · GAP-PH-* RESOLVED · NOTE-* Leave closed for TL

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/task/web-rmms-ph-accept.md
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/design.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/STATUS.md
- next: dev · implement/web-rmms-ph-accept.md
