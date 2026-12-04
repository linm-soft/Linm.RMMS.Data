# route_confirm — camera-tuan

| Field | Value |
|-------|-------|
| feature | `camera-tuan` |
| decision | **route_a** |
| autoApprove | ON |
| confirmedAt | `2026-11-20T01:33:00.000Z` |
| taskId | `task_35c565c8` |

## route_a (selected)

- BY-URL `/camera-tuan` → sheet `#sc-cam-patrol` / DES-MOB-CT-PATROL
- Entry: tuan-duong / Field hub CTA «Camera tuần»
- Guest → `cpGuestGate` → login · **không** call domain
- Empty session → `emptyNoSession` → CTA mở ca (peer tuan-duong) · **không** invent open-session path
- Leave → `leaveModal` · stop scan · flush queue when online
- Peer `cam-patrol` **giữ** slug/screen riêng · share API only · **cấm** merge/overwrite
- **Cấm** invent tab · `mfeStdUrl` · ERP.*

## Rejected

- route_b / route_c — không dùng
