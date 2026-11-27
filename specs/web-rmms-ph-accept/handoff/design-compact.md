# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-accept
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5
writtenAt: 2026-11-14T16:55:00.000Z
taskId: task_79fae270
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: yes
real_view_parity: v1

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile List(+Detail RO) · N/A ERP Modal/Slideout · N/A Kind B
- 1 nút: hub `/cuc/nghiem-thu` (+ twin) LOOKUP `acceptList`+`acceptListSub` · **bỏ** placeholder · **giữ** Sub · Nav → `/cuc/nghiem-thu/danh-sach`
- product list `/cuc/nghiem-thu/danh-sach` · detail `/:id` · alias `/web-rmms-ph-accept` → product (GAP-PH-ROUTE-ALIAS RESOLVED)
- Live: GET patrol/nghiem-thu?search&page&pageSize · detail RO · cấm invent PhAccept* · write Out · acceptPay Out
- Labels: useFormOptions web-rmms-activity / LOOKUP acceptList+Sub · cấm hardcode VN
- DES-GRID / LinErpListFilterBar / filter-bar / DES-RPT: N/A
- Leave: N/A dirty · cấm alert · GPS/map Out · bare old routes Out
- open→SA: GAP-PH-DOMAIN-MAP

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.accept | acceptList/Sub | Button/Nav | drop placeholder · → /cuc/nghiem-thu/danh-sach |
| hub.twin | same | Button/Nav | twin list nếu hàng có |
| hub.pay | acceptPay | — | OUT |
| list.search | search | Text/Search | Live GET |
| list.row | code/route/status/result | ListRow | RO + pager |
| detail | NghiemThuDto | Text RO | GET {id} |
| auth.gate | login | Navigate | next=/cuc/nghiem-thu/danh-sach |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-accept
- mfeStdUrl: http://localhost:9301/web-rmms-ph-accept
- product: /cuc/nghiem-thu/danh-sach · /:id

## API / tasks (ids only)
- GET …/patrol/nghiem-thu?search&page&pageSize
- GET …/patrol/nghiem-thu/{id} RO
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · DES A–D PASS · G1–G10

## UNCLEAR
- GAP-PH-DOMAIN-MAP → SA (Patrol nghiem-thu · cấm invent)
- GAP-PH-ROUTE-ALIAS → RESOLVED (alias → product)
- NOTE-PEER-PAY / NOTE-OLD-ROUTE / NOTE-PEER-WRITE / NOTE-SCOPE → CLOSED Design

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-accept-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-accept-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/STATUS.md
