# route_confirm — tai-san-thu-thap

| Field | Value |
|-------|-------|
| feature | `tai-san-thu-thap` |
| changeScope | `new_page` |
| decision | **approve** (route_a) |
| confirmedBy | team_lead · `task_1af6bced` |
| confirmedAt | `2026-11-20T03:12:00.000+07:00` |
| autoApprove | ON |

## Route

| Field | Value |
|-------|-------|
| web BY-URL / URL-MAP | `/tai-san/thu-thap` · alias `/asset/collect` |
| native route id | `tai-san-thu-thap` |
| screen | DES-MOB-ASSET-COLLECT · `#sc-tai-san-thu-thap` (alias `#sc-asset-collect` OK) |
| api | GET init-data · asset-types · road-routes/search · opt patrol/sessions · POST `asset/road-assets` Source=manual |
| BFF | `mobile-bff/api/v1` · `RoadAssetsMobileController` + Integration · **cấm** invent path |
| mfeStdUrl | — · **cấm** |
| entry | hub `#sc-tai-san` tileCollect → push sheet · deep link VN/alias |
| back | → hub `tai-san` (Leave dirty if needed) |
| peer | cite AssetCollect / AssetCollectPage · **≠** adjust/AI/list |

## Notes

- Sheet create Pattern B · GPS deny on submit · photos local · media GAP P1
- Tab 5 shell giữ · **cấm** invent tab
- Hub `tai-san` tileCollect: Dev wire push (hiện toast)
- AssetHub live push OK · **cấm** overwrite hub body
- **Cấm** mfeStdUrl / ERP.* / Excel / demoItems / gõ tay GPS
