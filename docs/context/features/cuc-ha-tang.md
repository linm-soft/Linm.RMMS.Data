# Feature context — cuc-ha-tang

| | |
|---|---|
| feature | `cuc-ha-tang` |
| title | Cục — Chi tiết sổ hạ tầng (topic) |
| packKind | `sheet` |
| changeScope | `new_page` (native) |
| webRoute | `/cuc/:khuKey/ha-tang/:topic` · opt `?id=` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCuc/InfraDetailPage.tsx` |
| api | `GET api/v1/cuc/zones/{code}/infrastructure/{topic}` · qs `id?` |
| be | `CucBoardController` · `CucInfraRules` (REG-II snapshot asOf 2026-10-26) |
| bff | `Linm.RMMS.Mobile.Bff` catch-all proxy |
| entry | `cuc-khu` InfraDashboard → `cucPaths.infra` |
| status | data_analy done · task `task_9fd062a5` |

## Purpose

Màn đọc-only: biểu đồ (`donut` \| `bars`) + bảng rows cho một ô sổ hạ tầng theo `topic` (và slice `id` nếu có). Không CRUD. Overview KPI nằm ở `cuc-khu`.

## Topics

`tuyen` · `van-phong` · `cau` · `ham` · `nut-giao` · `tdn` · `tmc` · `don-vi` · `quoc-lo` · `cao-toc` · `mat-cat`

## OUT

- Typed CRUD / invent API
- ERP.* / Domains/Master / mfeStdUrl
- Gộp `/gis/ha-tang` (GIS draw) vào slug này
- Overview GET bind trên slug detail

## Artifacts

- `specs/_data-analy/cuc-ha-tang-control-hint.md`
- `specs/_data-analy/cuc-ha-tang-real-data.md`
- `specs/_data-analy/cuc-ha-tang-bff-endpoints.md`
- `specs/_data-analy/cuc-ha-tang-action-tree.md`
- `specs/cuc-ha-tang/STATUS.md`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T06:43:11.086Z` |
