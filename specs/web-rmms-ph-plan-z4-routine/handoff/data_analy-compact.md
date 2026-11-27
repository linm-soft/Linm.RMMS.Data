# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-plan-z4-routine
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T03:56:11.000Z
contentHash: sha256:c3084afe902a4b86f77c5b2cae2f72c06584b3d6cbaf79379778f68a305a94d5
sourceFormReady: no

## Decisions
- changeScope: edit_page (bác packet new_page / MFE Asset → Mobile)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile
- be: D:/AI-QLBD/Linm.RMMS.WebService · cite Maintenance/Integration · cấm ERP.*
- bff: Mobile.Bff :5202 · cấm Web BFF client
- 1 nút: planZone4 × planRoutine «Bảo dưỡng thường xuyên» · **giữ** placeholder «Chưa có màn hình.» · cấm siblings
- Live list: **none P1** · GAP workType ≠ tờ · zone code chưa gắn · list `/khu-4/bao-duong` deferred
- write: Out · open questions: GAP → SA/BE (không AskQuestion data_analy)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone4 | planZone4 | Accordion | LOOKUP web-rmms-activity |
| hub.planRoutine | planRoutine | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-LIST `/cuc/ke-hoach/khu-4/bao-duong` deferred · PH-STD `/web-rmms-ph-plan-z4-routine`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · peerStdUrl= http://localhost:9301/web-rmms-ph-plan-z4-routine
- filterBar Kind B / DES-GRID: N/A

## API / tasks (ids only)
- FormMode→API: Placeholder hub · **no** Live GET bind
- nearest cite only: GET maintenance/work-orders (AllowedWorkTypes) · integration/departments|org-units
- real-data §A+§B: PASS (GAP documented) · sourceFormReady=no
- map: none · write: none
- T-*: (TL)

## UNCLEAR
- GAP-PH-WORKTYPE: cấm map repair/inspect/emergency
- GAP-PH-ZONE-CODE: departments/org-units chưa mã Khu 4
- GAP-PH-LIST-API: không invent controller
- GAP-PH-DOMAIN-MAP: SA khi có Live
- NOTE-SIBLING: zone1/2/3 / periodic / emergency / planInfo Out

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-routine-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-routine-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-plan-z4-routine.md
- research: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-research.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/STATUS.md
