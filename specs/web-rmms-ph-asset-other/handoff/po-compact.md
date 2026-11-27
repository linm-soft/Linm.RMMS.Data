# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-asset-other
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T07:22:12.000Z
contentHash: sha256:269c7c518079003ba53bad6ee15bcb5f14b805811fa620718af73015a156648d
sourceFormReady: no
taskId: task_7e9b6c87
changeScope: edit_page

## Decisions
- 1 nút hub: tile `other` / LOOKUP `assetOther`+`assetOtherSub`+`placeholder` · **giữ** `data-placeholder="1"` · **cấm** Nav/list P1
- changeScope=edit_page (bác new_page / MFE Asset) · Mobile Activity · phone 430
- Live list: **none P1** · PH-LIST `/cuc/tai-san/khac` deferred · DES-GRID/Kind B **N/A**
- Write Out · auth next= · giữ `/cuc`+hotline · ≠ road-routes (ph-net)
- cite only: GET asset-types · GET road-assets · Mobile.Bff · **cấm ERP.*** / Web BFF
- GAP type-code/list-api/domain-map → SA/BE · NOTE-META Dev meta-only
- e2eQa queued · Design: prototype+reviewUrl hub card · **cấm** fake list

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetOther | assetOther | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.assetOtherSub | assetOtherSub | Text RO | giữ dòng phụ tờ |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 · PH-HUB `/cuc/tai-san` · PH-HUB-TWIN `/hoat-dong/tai-san`
- PH-LIST + twin deferred · PH-STD `/web-rmms-ph-asset-other`
- PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl=(Design) · mfeStdUrl=http://localhost:9301/web-rmms-ph-asset-other
- filterBar Kind B / DES-GRID: N/A

## API / tasks (ids only)
- FormMode↔API: Placeholder hub · no Live GET bind
- nearest cite: GET integration/asset-types · GET asset/road-assets
- map: none · write: none · T-*: (TL)

## UNCLEAR
- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API · GAP-PH-DOMAIN-MAP
- NOTE-≠-PH-NET · NOTE-SIBLING · NOTE-SCOPE · NOTE-META

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-other/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-other-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-other-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-other/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-other/STATUS.md
