# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-asset-atgt
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56
writtenAt: 2026-11-14T07:05:00.000Z
taskId: task_dcbe4dae
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub placeholder · no fake list)
- 1 nút: hub `/cuc/tai-san` (+ twin) tile `atgt` / LOOKUP `assetAtgt`+`assetAtgtSub`+`placeholder` · **giữ** data-placeholder=1 · cấm Nav
- product hub `/cuc/tai-san` · list `/he-thong-atgt` deferred · alias `/web-rmms-ph-asset-atgt` = hub-focus stub
- Live P1: **none** · cite only asset-types + road-assets · cấm gán mã · cấm invent PhAssetAtgt* · write Out
- ≠ ph-net road-routes · ≠ Safety `/cuc/atgt` · siblings Out
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard / DES-RPT: N/A
- Leave: N/A dirty · cấm alert
- open: GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API · GAP-PH-DOMAIN-MAP → SA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetAtgt | assetAtgt | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.assetAtgtSub | assetAtgtSub | Text RO | giữ sub tờ |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next= khi cần |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-asset-atgt
- mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-atgt

## API / tasks (ids only)
- Live bind: none P1
- cite only: GET mobile-bff/api/v1/integration/asset-types · GET …/asset/road-assets
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A

## UNCLEAR
- GAP-PH-ASSET-TYPE-CODE → SA/BE (cấm gán mã)
- GAP-PH-LIST-API → SA · Dev không mở /he-thong-atgt P1
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-ROUTE-ALIAS → hub-focus stub (Design chốt)
- NOTE-≠-SAFETY-HUB → CLOSED

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-atgt-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-atgt-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/STATUS.md
