# route_confirm — tai-san-ket-cau

| Field | Value |
|-------|-------|
| feature | `tai-san-ket-cau` |
| changeScope | `new_page` |
| decision | **approve** (route_a) |
| confirmedBy | team_lead · `task_8394e614` |
| confirmedAt | `2026-11-19T23:20:00.000+07:00` |
| autoApprove | ON |

## Route

| Field | Value |
|-------|-------|
| web BY-URL / URL-MAP | `/tai-san/ket-cau` · alias `/asset/kcht` |
| native route id | `tai-san-ket-cau` |
| screen | DES-MOB-TSKC · `#sc-tai-san-ket-cau` |
| api | GET `integration/asset-types` (?page=1&pageSize=200) |
| BFF | `mobile-bff/api/v1` · `AssetTypesMobileController` · **cấm** invent path |
| mfeStdUrl | — · **cấm** |
| entry | hub `#sc-tai-san` tileKcht → push ket-cau · deep link VN/alias |
| back | ket-cau → hub `tai-san` |
| peer | cite AssetKchtPage / web-rmms-asset-kcht · **≠** `#sc-asset-kcht` hang-muc Dashboard |

## Notes

- Hub type-grid · search client fold · tile → `tai-san-danh-sach?type=`
- Tab 5 shell giữ · **cấm** invent tab
- Hub tileKcht: Dev wire push (hiện toast pending)
- **Cấm** mfeStdUrl / ERP.* / Kind B / invent `asset/kcht` / overwrite Dashboard
