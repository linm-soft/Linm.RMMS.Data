# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-plan-z3-sudden
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T03:40:00.000Z
contentHash: sha256:787be66858da7f14aa9300922f9196c22180d1364231dc797063bd6167b9ee45
sourceFormReady: no

## Decisions
- changeScope: edit_page (bác packet new_page / MFE Asset → Mobile)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile
- be: D:/AI-QLBD/Linm.RMMS.WebService · cite Maintenance/Integration · cấm ERP.*
- bff: Mobile.Bff :5202 · cấm Web BFF client
- 1 nút: planZone3 × planEmergency «Sửa chữa đột xuất» · **giữ** placeholder «Chưa có màn hình.» · cấm siblings
- Live list: **none P1** · GAP workType ≠ tờ (literal emergency = bẫy) · zone code chưa gắn · list `/khu-3/dot-xuat` deferred
- write: Out · open questions: GAP → SA/BE (không AskQuestion data_analy)
- meta: hubKidFeature/hubKidZone/focus zone3×emergency chưa gắn — Dev meta-only OK · cấm Nav

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone3 | planZone3 | Accordion | LOOKUP web-rmms-activity |
| hub.planEmergency | planEmergency | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-LIST `/cuc/ke-hoach/khu-3/dot-xuat` deferred · PH-STD `/web-rmms-ph-plan-z3-sudden`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · peerStdUrl= http://localhost:9301/web-rmms-ph-plan-z3-sudden
- filterBar Kind B / DES-GRID: N/A

## API / tasks (ids only)
- FormMode↔API: Placeholder hub · **no** Live GET bind
- nearest cite only: GET maintenance/work-orders (AllowedWorkTypes) · integration/departments|org-units
- real-data §A+§B: PASS (GAP documented) · sourceFormReady=no
- map: none · write: none
- T-*: (TL)

## UNCLEAR
- GAP-PH-WORKTYPE: cấm map repair/inspect/emergency
- GAP-PH-ZONE-CODE: departments/org-units chưa mã Khu 3
- GAP-PH-LIST-API: không invent controller
- GAP-PH-DOMAIN-MAP: SA khi có Live
- GAP-PH-META-ATTR: data-feature/focus zone3×emergency chưa gắn
- NOTE-SIBLING: zone1/2/4 / routine / periodic / planInfo Out

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-sudden-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z3-sudden-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-plan-z3-sudden.md
- research: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-research.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-sudden/STATUS.md
