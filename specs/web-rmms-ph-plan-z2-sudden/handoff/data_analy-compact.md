# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-plan-z2-sudden
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T02:35:00.000Z
contentHash: sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1
sourceFormReady: no

## Decisions
- changeScope: edit_page (bác packet new_page / MFE Asset → Mobile)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile
- be: D:/AI-QLBD/Linm.RMMS.WebService · cite Maintenance/Integration · cấm ERP.*
- bff: Mobile.Bff :5202 · cấm Web BFF client
- 1 nút: planZone2 × planEmergency «Sửa chữa đột xuất» · **giữ** placeholder «Chưa có màn hình.» · cấm siblings
- Live list: **none P1** · GAP workType ≠ tờ (literal emergency = bẫy) · zone code chưa gắn · list `/khu-2/dot-xuat` deferred
- write: Out · open questions: GAP → SA/BE (không AskQuestion data_analy)
- meta: hubKidFeature/focus zone2×emergency chưa gắn — Dev meta-only OK · cấm Nav

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planZone2 | planZone2 | Accordion | LOOKUP web-rmms-activity |
| hub.planEmergency | planEmergency | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.placeholder | placeholder | Text RO | giữ dòng phụ |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-LIST `/cuc/ke-hoach/khu-2/dot-xuat` deferred · PH-STD `/web-rmms-ph-plan-z2-sudden`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · peerStdUrl= http://localhost:9301/web-rmms-ph-plan-z2-sudden
- filterBar Kind B / DES-GRID: N/A

## API / tasks (ids only)
- FormMode↔API: Placeholder hub · **no** Live GET bind
- nearest cite only: GET maintenance/work-orders (AllowedWorkTypes) · integration/departments|org-units
- real-data §A+§B: PASS (GAP documented) · sourceFormReady=no
- map: none · write: none
- T-*: (TL)

## UNCLEAR
- GAP-PH-WORKTYPE: cấm map repair/inspect/emergency
- GAP-PH-ZONE-CODE: departments/org-units chưa mã Khu 2
- GAP-PH-LIST-API: không invent controller
- GAP-PH-DOMAIN-MAP: SA khi có Live
- GAP-PH-META-ATTR: data-feature/focus zone2×emergency chưa gắn
- NOTE-SIBLING: zone1/3/4 / routine / periodic / planInfo Out

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z2-sudden-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z2-sudden-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-plan-z2-sudden.md
- research: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-research.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/STATUS.md
