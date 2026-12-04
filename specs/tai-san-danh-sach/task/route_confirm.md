# route_confirm — tai-san-danh-sach

| Field | Value |
|-------|-------|
| feature | `tai-san-danh-sach` |
| changeScope | `new_page` |
| decision | **approve** (route_a) |
| confirmedBy | team_lead · `task_ff37b6a8` |
| confirmedAt | `2026-11-19T21:00:00.000+07:00` |
| autoApprove | ON |

## Route

| Field | Value |
|-------|-------|
| web BY-URL / URL-MAP | `/tai-san/danh-sach` · alias `/asset/list` |
| native route id | `tai-san-danh-sach` |
| screen | DES-MOB-ASSET-LIST · `#sc-tai-san-danh-sach` (alias `#sc-asset-list` OK) |
| api | GET `asset/road-assets` (?search&page&pageSize=50) · GET `asset/road-assets/{id}` |
| BFF | `mobile-bff/api/v1` · `RoadAssetsMobileController` · **cấm** invent path |
| mfeStdUrl | — · **cấm** |
| entry | hub `#sc-tai-san` tileList → push list · deep link VN/alias |
| back | list → hub `tai-san` · detail clear `?id=` |
| peer | cite AssetList / AssetDetail / web-rmms-asset-list · **≠** `cuc-tai-san-tra-cuu` |

## Notes

- List+detail RO same-slug · pin → `ban-do?focus=` reuse
- Tab 5 shell giữ · **cấm** invent tab
- Hub tileList: Dev wire push (hiện toast pending)
- **Cấm** mfeStdUrl / ERP.* / Kind B chips
