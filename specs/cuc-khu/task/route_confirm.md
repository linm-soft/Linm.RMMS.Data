# route_confirm — cuc-khu

| Field | Value |
|-------|-------|
| feature | `cuc-khu` |
| changeScope | `new_page` |
| decision | **approve** |
| confirmedBy | team_lead · `task_95d2bebe` |
| confirmedAt | `2026-11-19T18:25:00.000+07:00` |
| autoApprove | ON |

## Route

| Field | Value |
|-------|-------|
| web BY-URL / URL-MAP | `/cuc/:khuKey` |
| native route id | `cuc-khu` |
| screen | DES-MOB-CUC-KHU · `#sc-cuc-khu` · `data-testid=cuc-khu` |
| api | `GET cuc/zones/{code}` · `GET cuc/zones/{code}/infrastructure` |
| BFF | MobileApiProxy → CucBoardController · 1:1 |
| mfeStdUrl | — · **cấm** |
| entry | deep-link / board → `cucPaths.khu` |
| back | pop parent |

## Notes

- Hub 2-face RO (work InfraDashboard · area `?mat=khu`) · **cấm** typed CRUD · **cấm** invent API
- Sibling CTA: infra → `cuc-ha-tang` · ops → `cuc-van-hanh`
- Siblings `cuc-ha-tang` / `cuc-van-hanh` remain **pending_confirm** · **cấm** auto start
- Parent board slug wire = parent `cuc`/`cuc-dbvn` · **không** bind board GET trên owner
- Peer std / MFE: N/A
