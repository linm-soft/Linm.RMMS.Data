# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-asset-search
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2
writtenAt: 2026-11-14T07:45:00.000Z
taskId: task_53eb903a

## Decisions
- changeScope: edit_page (packet new_page+Asset = sai · Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile List(+Detail RO) · no ERP Kind B · no write P1 · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService Asset road-assets + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/tai-san` assetSearch · giữ nhãn · bỏ placeholder · → `/cuc/tai-san/tra-cuu`
- Twin: `/hoat-dong/tai-san` + list `/hoat-dong/tai-san/tra-cuu` nếu hàng có · cấm nút anh em
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: GET asset/road-assets?search&page&pageSize (+ detail RO) · cấm invent AssetSearch* · cấm POST/PUT/DELETE P1
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC assetSearch
- filterBar: N/A · chart/stat API out P1
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SUB · NOTE-STAT

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.assetSearch | assetSearch | Button/Nav | → `/cuc/tai-san/tra-cuu` |
| list.search | search | Text/Search | Live GET |
| list.row | Code/Type/Route | ListRow | RO |
| detail | DTO RO | Text RO | GET {id} |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-asset-search · product `/cuc/tai-san/tra-cuu`

## API / tasks (ids only)
- GET mobile-bff/api/v1/asset/road-assets?search&page&pageSize
- GET …/asset/road-assets/{id} RO
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · §E chrome PASS

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-SUB · NOTE-STAT

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-search-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-asset-search-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-asset-search.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/STATUS.md
