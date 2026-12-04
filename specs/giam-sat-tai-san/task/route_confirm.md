# route_confirm — giam-sat-tai-san

| Field | Value |
|-------|-------|
| feature | `giam-sat-tai-san` |
| changeScope | `new_page` |
| decision | **approve** (route_a) |
| confirmedBy | team_lead · `task_3a9c189a` |
| confirmedAt | `2026-11-20T02:15:00.000Z` |
| autoApprove | ON |

## Route

| Field | Value |
|-------|-------|
| web BY-URL / URL-MAP | `/giam-sat/tai-san` · SuperviseAssetDashPage |
| native route id | `giam-sat-tai-san` |
| screen | DES-MOB-GSTS · `#sc-supervise-asset-dash` |
| api | GET `gis/summary-by-type` (+ optional zoneOrgCode omit P1) |
| BFF | `mobile-bff/api/v1` · Gis proxy · **cấm** invent path |
| mfeStdUrl | — · **cấm** |
| entry | Giám sát hub → push `#sc-supervise-asset-dash` · deep link `/giam-sat/tai-san` |
| back | → parent `giam-sat` |
| outbound | typeRow → `tai-san-danh-sach?type=` · segMap → `ban-do` · guest → `dang-nhap` |
| peer | ≠ AssetHub `tai-san` · ≠ `cuc-tai-san` · **cấm** primary `asset/road-assets/summary-by-type` |

## Notes

- Hub dash RO · total + typeRow · LABEL-01 client label/icon · **cấm** invent label API
- Tab 5 shell giữ · **cấm** invent tab
- Sibling list/map STATUS done → cite only · **cấm** re-enqueue
- **Cấm** mfeStdUrl / ERP.* / CRUD / FilterBar / export / map-on-slug / fake counts
