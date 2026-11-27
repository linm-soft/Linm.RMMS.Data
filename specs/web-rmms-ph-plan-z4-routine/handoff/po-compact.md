# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-plan-z4-routine
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T04:00:00.000Z
contentHash: sha256:c3084afe902a4b86f77c5b2cae2f72c06584b3d6cbaf79379778f68a305a94d5
sourceFormReady: no
changeScope: edit_page

## Decisions
- packKind=list confirm · P1 hub placeholder only (list deferred)
- edit_page · Mobile · phone430 · bác new_page/Asset
- 1 nút planZone4×planRoutine · giữ LOOKUP + data-placeholder=1 + «Chưa có màn hình.»
- cấm Nav/list mount · cấm Live GET · cấm map workType · cấm write · cấm ERP.* · cấm Web BFF
- twin hub cùng rule · public /cuc+hotline giữ · auth next=
- Grid/filterBar Kind B: N/A · no fake grid
- GAP → SA/BE · không block PO DoR
- handoff Design: PH-* hub card · reviewUrl · cấm fake list

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone4 | planZone4 | Accordion | LOOKUP · expand |
| hub.planRoutine | planRoutine | Placeholder | giữ placeholder · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-LIST `/cuc/ke-hoach/khu-4/bao-duong` deferred · PH-STD `/web-rmms-ph-plan-z4-routine`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- Leave: /ban-do /phan-anh /tai-san/danh-sach /tuan-duong /tuan-kiem /nghiem-thu /nhat-ky
- filterBar Kind B / DES-GRID: N/A
- reviewUrl= (Design) · peerStdUrl= http://localhost:9301/web-rmms-ph-plan-z4-routine

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- cite only: GET maintenance/work-orders · integration/departments|org-units
- write: none · invent PlanZ4Routine*: cấm
- GAP-PH-WORKTYPE · ZONE-CODE · LIST-API · DOMAIN-MAP · ROUTE-ALIAS
- NOTE-SIBLING Out · NOTE-MFE-ATTR optional focus attrs
- T-*: (TL)

## UNCLEAR
- (none for PO DoR) · open GAP owned by SA/BE when Live

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-routine-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-routine-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/handoff/data_analy-compact.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-plan-z4-routine.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/STATUS.md
