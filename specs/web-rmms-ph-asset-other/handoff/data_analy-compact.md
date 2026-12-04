# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-asset-other
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T07:25:00.000Z
contentHash: sha256:269c7c518079003ba53bad6ee15bcb5f14b805811fa620718af73015a156648d
sourceFormReady: no
taskId: task_4ce520e6

## Decisions
- changeScope: edit_page (bác packet new_page / MFE Asset → Mobile Activity)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile
- be: D:/AI-QLBD/Linm.RMMS.WebService · cite Asset/Integration · cấm ERP.*
- bff: Mobile.Bff :5202 · cấm Web BFF client
- 1 nút: tile `other` / LOOKUP `assetOther` «Tài sản khác» · sub `assetOtherSub` · **giữ** placeholder «Chưa có màn hình.» · cấm siblings
- Live list: **none P1** · GAP không mã asset-types khớp tờ · list `/cuc/tai-san/khac` deferred
- ≠ ph-net `road-routes`
- write: Out · Auth next= · giữ mở `/cuc` + `/cuc/duong-day-nong`
- open: GAP → SA/BE (không AskQuestion data_analy)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetOther | assetOther | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.assetOtherSub | assetOtherSub | Text RO | giữ dòng phụ tờ |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/tai-san` · PH-HUB-TWIN `/hoat-dong/tai-san`
- PH-LIST `/cuc/tai-san/khac` deferred · PH-STD `/web-rmms-ph-asset-other`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · mfeStdUrl= http://localhost:9301/web-rmms-ph-asset-other
- filterBar Kind B / DES-GRID: N/A

## API / tasks (ids only)
- FormMode↔API: Placeholder hub · **no** Live GET bind
- nearest cite only: GET integration/asset-types · GET asset/road-assets
- real-data §A+§B: PASS (GAP documented) · sourceFormReady=no
- map: none · write: none
- T-*: (TL)

## UNCLEAR
- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API · GAP-PH-DOMAIN-MAP
- NOTE-≠-PH-NET · NOTE-SIBLING · NOTE-SCOPE · NOTE-META

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-other-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-other-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-asset-other.md
- research: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-research.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-other/STATUS.md
