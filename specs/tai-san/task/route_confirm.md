# route_confirm — tai-san

| Field | Value |
|-------|-------|
| feature | `tai-san` |
| changeScope | `new_page` |
| decision | **approve** (route_a) |
| confirmedBy | team_lead · `task_eff643d8` |
| confirmedAt | `2026-11-19T20:20:00.000+07:00` |
| autoApprove | ON |

## Route

| Field | Value |
|-------|-------|
| web BY-URL / URL-MAP | `/tai-san` · alias `/asset` |
| native route id | `tai-san` |
| screen | DES-MOB-TS · `#sc-tai-san` |
| api | API-01..03 GET (road-routes/search · asset-types · ai-vision/asset-candidates Draft) |
| BFF | `mobile-bff/api/v1` · MobileApiProxy 1:1 · **cấm** invent asset-hub |
| mfeStdUrl | — · **cấm** |
| entry | Trang chủ tile/row → push hub Tài sản |
| back | pop `trang-chu` |
| peer | cite `asset-hub` · **≠** `cuc-tai-san` |

## Notes

- Hub wallet Live + 5 tiles + rowGis + AH-07 · **cấm** typed CRUD
- Tiles sibling → toast pending_confirm · rowGis → **nav** `ban-do` (done)
- Tab 5 shell giữ (home selected)
- Deep link VN `/tai-san` (alias `/asset`)
