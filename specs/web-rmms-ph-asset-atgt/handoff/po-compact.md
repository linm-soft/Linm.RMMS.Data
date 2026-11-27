# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-asset-atgt
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T07:00:00.000Z
contentHash: sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56
sourceFormReady: no
taskId: task_36e010dd

## Decisions
- changeScope: edit_page · packKind: list confirmed
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout / Kind B
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone ≤430
- be: Linm.RMMS.WebService · cite Asset+Integration · cấm ERP.*
- bff: Mobile.Bff :5202 · cấm Web BFF
- 1 nút: tile `atgt` / LOOKUP assetAtgt+assetAtgtSub+placeholder · giữ data-placeholder=1 · cấm Nav/siblings
- Live list: none P1 · PH-LIST deferred · sourceFormReady=no
- Grid/filter DES-GRID / Kind B: N/A
- Write/map: Out · Auth next= · giữ /cuc + hotline
- ≠ ph-net road-routes · ≠ Safety /cuc/atgt
- open GAP → SA/BE (không AskQuestion PO)
- handoff Design: PH-* hub card · cấm fake list · reviewUrl=

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetAtgt | assetAtgt | Placeholder | giữ placeholder · cấm Nav |
| hub.assetAtgtSub | assetAtgtSub | Text RO | giữ sub tờ |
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
- FormMode→API: Placeholder hub · no Live GET bind
- nearest cite only: GET integration/asset-types · GET asset/road-assets
- real-data §A+§B: PASS (GAP) · sourceFormReady=no
- map: none · write: none
- T-*: (TL)

## UNCLEAR
- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API · GAP-PH-DOMAIN-MAP
- NOTE-≠-PH-NET · NOTE-≠-SAFETY-HUB · NOTE-SIBLING · NOTE-SCOPE

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-atgt-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-atgt-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-asset-atgt.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/STATUS.md
