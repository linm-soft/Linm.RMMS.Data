# route_confirm — cuc-ha-tang

| Field | Value |
|-------|-------|
| feature | `cuc-ha-tang` |
| changeScope | `new_page` |
| decision | **approve** |
| confirmedBy | team_lead · `task_4ce8159a` |
| confirmedAt | `2026-11-19T13:25:00.000+07:00` |
| autoApprove | ON |

## Route

| Field | Value |
|-------|-------|
| web BY-URL / URL-MAP | `/cuc/:khuKey/ha-tang/:topic` (+ qs `id?`) |
| native route id | `cuc-ha-tang` |
| screen | DES-MOB-CUC-HA-TANG · `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail` |
| api | `GET cuc/zones/{code}/infrastructure/{topic}` · qs `id?` |
| BFF | MobileApiProxy → CucBoardController · 1:1 |
| mfeStdUrl | — · **cấm** |
| entry | `cuc-khu` InfraDashboard tile → `cucPaths.infra` |
| back | pop `cuc-khu` |

## Notes

- Sheet RO chart+rows · ChartHost donut\|bars · **cấm** typed CRUD · **cấm** invent API
- Topics: tuyen · van-phong · cau · ham · nut-giao · tdn · tmc · don-vi · quoc-lo · cao-toc · mat-cat
- Overview GET `.../infrastructure` owner **cuc-khu** · không bind ở pack này
- Siblings `cuc-khu` / `cuc-van-hanh` remain **pending_confirm** · **cấm** auto start
- Peer std / MFE: N/A
