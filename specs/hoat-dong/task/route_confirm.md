# route_confirm — hoat-dong

| Field | Value |
|-------|-------|
| feature | `hoat-dong` |
| changeScope | `new_page` |
| decision | **approve** (route_a) |
| confirmedBy | team_lead · `task_a4ef9962` |
| confirmedAt | `2026-11-20T11:50:00.000Z` |
| autoApprove | ON |

## Route

| Field | Value |
|-------|-------|
| web BY-URL / URL-MAP | `/hoat-dong` |
| native route id | `hoat-dong` |
| screen | DES-MOB-HD · `#sc-hoat-dong` · `LAY-HUB` · `data-testid=activity-home` |
| api | **none** · static LOOKUP + hero + 6 HubRow · **cấm** invent hoat-dong ctrl |
| BFF | **none** trên slug · **cấm** Mobile.Bff call |
| mfeStdUrl | — · **cấm** |
| entry | Trang chủ tile/row → push hub Hoạt động |
| back | pop `trang-chu` |
| guest | `guestGate` → Navigate `next=/cuc/dbvn` (Login CTA) |
| peer | ActivityHome SSOT · **≠** sibling hubs · **≠** `hoat-dong-tai-san` |

## Nav rows (pending_confirm siblings)

| HubRow | → feature | status |
|--------|-----------|--------|
| rowPlan | `hoat-dong-ke-hoach` | pending_confirm · toast/stub OK · **cấm** auto start |
| rowPatrol | `hoat-dong-tuan` | pending_confirm |
| rowAccept | `hoat-dong-nghiem-thu` | pending_confirm |
| rowStorm | `hoat-dong-thien-tai` | pending_confirm |
| rowSafety | `hoat-dong-atgt` | pending_confirm |
| rowReport | `hoat-dong-bao-cao` | pending_confirm |

## Notes

- Hub static · hero decorative · **cấm** Lưu/submit · **cấm** viewChip
- GAP-LAY-HUB-7: **cấm** row tài sản root · OUT enqueue `hoat-dong-tai-san`
- Offline: no write queue · hub **vẫn mở** · GPS/camera N/A
- Deep link VN `/hoat-dong`
