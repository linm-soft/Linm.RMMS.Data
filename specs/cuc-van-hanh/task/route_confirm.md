# route_confirm — cuc-van-hanh

| Field | Value |
|-------|-------|
| feature | `cuc-van-hanh` |
| changeScope | `new_page` |
| decision | **approve** |
| confirmedBy | team_lead · `task_d95d6cdb` |
| confirmedAt | `2026-11-19T16:30:00.000+07:00` |
| autoApprove | ON |

## Route

| Field | Value |
|-------|-------|
| web BY-URL / URL-MAP | `/cuc/:khuKey/van-hanh` |
| native route id | `cuc-van-hanh` |
| screen | DES-MOB-CUC-VAN-HANH · `#sc-cuc-van-hanh` · `data-testid=cuc-ops` |
| api | `GET cuc/zones/{code}/dashboard?from&to` |
| BFF | MobileApiProxy → CucBoardController · 1:1 |
| mfeStdUrl | — · **cấm** |
| entry | `cuc-khu` OpsCriterion → `cucPaths.ops(zone)` |
| back | pop `cuc-khu` |

## Notes

- Hub KPI + date filter · **cấm** typed CRUD · **cấm** invent API
- Cards: patrol→giam-sat · inspect→cuc-phien · incident→van-de · work×4→cong-viec
- Siblings `giam-sat` / `cuc-phien` / `van-de` / `cong-viec` remain **pending_confirm** · **cấm** auto start · **cấm** sibling list bind
- Peer std / MFE: N/A
