# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-plan-z3-routine
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:13148b7ce89971583069e65c9616ea7cddb1633755c59d6078a2aed009094bdb
writtenAt: 2026-11-14T03:00:00.000Z
taskId: task_68a247e3
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1
- 1 nút: hub `/cuc/ke-hoach` (+ twin) planZone3×planRoutine · **giữ** data-placeholder=1 + LOOKUP placeholder · **cấm** Nav list P1
- product list `/cuc/ke-hoach/khu-3/bao-duong` deferred · alias `/web-rmms-ph-plan-z3-routine` = hub-focus stub
- Live P1: **none** · cite only work-orders / departments|org-units · write Out
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard: N/A
- DES-RPT / Report AC: N/A
- Leave: N/A dirty · cấm alert
- open: GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP → SA/BE

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone3 | planZone3 | Accordion | LOOKUP · expand only |
| hub.planRoutine | planRoutine | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |
| public.keep | /cuc+hotline | — | giữ mở |
| std.alias | PH-STD | — | hub-focus · no list |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / PH-LIST-TWIN deferred (no fake)
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-plan-z3-routine
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-z3-routine

## API / tasks (ids only)
- Live GET: none P1 · Write: none
- cite only: GET mobile-bff/api/v1/maintenance/work-orders · integration/departments|org-units
- Auth dang-nhap next= hub path
- design_confirm approve · autoApprove ON

## UNCLEAR
- GAP-PH-WORKTYPE → SA/BE · cấm map workType
- GAP-PH-ZONE-CODE → SA/BE
- GAP-PH-LIST-API → không invent controller
- GAP-PH-DOMAIN-MAP → SA khi Live
- GAP-PH-ROUTE-ALIAS → Dev không mount list P1

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-routine-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-routine-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/STATUS.md
