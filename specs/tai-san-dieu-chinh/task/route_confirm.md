# route_confirm — tai-san-dieu-chinh

| Field | Value |
|-------|-------|
| feature | `tai-san-dieu-chinh` |
| changeScope | `new_page` |
| decision | **approve** (route_a) |
| confirmedBy | team_lead · `task_3d3c6759` |
| confirmedAt | `2026-11-19T23:00:00.000+07:00` |
| autoApprove | ON |

## Route

| Field | Value |
|-------|-------|
| web BY-URL / URL-MAP | `/tai-san/dieu-chinh` · alias `/asset/adjust` |
| native route id | `tai-san-dieu-chinh` |
| screen | DES-MOB-ASSET-ADJUST · `#sc-tai-san-dieu-chinh` (alias `#sc-asset-adjust` OK) |
| api | GET `asset/road-assets` (?search&page&pageSize=50) · DELETE `asset/road-assets/{id}` soft |
| BFF | `mobile-bff/api/v1` · `RoadAssetsMobileController` · **cấm** invent path |
| mfeStdUrl | — · **cấm** |
| entry | hub `#sc-tai-san` tileAdjust → push list · deep link VN/alias |
| back | → hub `tai-san` |
| peer | Sửa → `tai-san-danh-sach?id=` · cite AssetAdjust / web-rmms-asset-adjust · **≠** collect/AI |

## Notes

- List + soft DELETE modal AA-08 · Sửa reuse peer · **cấm** PUT
- Tab 5 shell giữ · **cấm** invent tab
- Hub `tai-san` tileAdjust: Dev wire push (hiện toast)
- AssetHub live push OK · **cấm** overwrite hub body
- **Cấm** mfeStdUrl / ERP.* / Kind B chips / demoItems
