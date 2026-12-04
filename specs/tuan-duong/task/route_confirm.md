# route_confirm — tuan-duong

| Field | Value |
|-------|-------|
| feature | `tuan-duong` |
| decision | **route_a** |
| autoApprove | ON |
| confirmedAt | `2026-11-20T04:00:00.000Z` |
| taskId | `task_890e01d0` |

## route_a (selected)

- BY-URL `/tuan-duong` · alias `/field/tuan-duong` → PatrolHubPage `#sc-tuan-duong` / DES-MOB-TD-HUB
- Tab Field / Home tile «Tuần đường» → this hub
- Segment idx **0** = owner (Tuần đường) · idx **1** → push `cham-cong`
- Nav sync / Lưu trữ → push `luu-tru`
- btnOpenSession → push `tuan-duong-mo-ca`
- startOptions → POST `patrol/sessions` begin-shift
- **Cấm** invent tab · `mfeStdUrl` · sheet check-in

## Rejected

- route_b / route_c — không dùng
