# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-asset-atgt
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T06:54:47.000Z
contentHash: sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56
sourceFormReady: no
taskId: task_c7317e06

## Decisions
- changeScope: edit_page (bác packet new_page / MFE Asset → Mobile Activity)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile
- be: D:/AI-QLBD/Linm.RMMS.WebService · cite Asset/Integration · cấm ERP.*
- bff: Mobile.Bff :5202 · cấm Web BFF client
- 1 nút: tile `atgt` / LOOKUP `assetAtgt` «Hệ thống ATGT» · sub `assetAtgtSub` · **giữ** placeholder «Chưa có màn hình.» · cấm siblings
- Live list: **none P1** · GAP không mã asset-types khớp tờ · list `/cuc/tai-san/he-thong-atgt` deferred
- ≠ ph-net `road-routes` · ≠ Safety hub `/cuc/atgt`
- write: Out · Auth next= · giữ mở `/cuc` + `/cuc/duong-day-nong`
- open: GAP → SA/BE (không AskQuestion data_analy)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetAtgt | assetAtgt | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.assetAtgtSub | assetAtgtSub | Text RO | giữ dòng phụ tờ |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/tai-san` · PH-HUB-TWIN `/hoat-dong/tai-san`
- PH-LIST `/cuc/tai-san/he-thong-atgt` deferred · PH-STD `/web-rmms-ph-asset-atgt`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · mfeStdUrl= http://localhost:9301/web-rmms-ph-asset-atgt
- filterBar Kind B / DES-GRID: N/A

## API / tasks (ids only)
- FormMode→API: Placeholder hub · **no** Live GET bind
- nearest cite only: GET integration/asset-types · GET asset/road-assets
- real-data §A+§B: PASS (GAP documented) · sourceFormReady=no
- map: none · write: none
- T-*: (TL)

## UNCLEAR
- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API · GAP-PH-DOMAIN-MAP
- NOTE-≠-PH-NET · NOTE-≠-SAFETY-HUB · NOTE-SIBLING · NOTE-SCOPE

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-atgt-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-atgt-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-asset-atgt.md
- research: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-research.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/STATUS.md
