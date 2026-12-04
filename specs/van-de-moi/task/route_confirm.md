# route_confirm — van-de-moi

| Field | Value |
|-------|-------|
| feature | `van-de-moi` |
| packKind | `sheet` |
| decision | **route_a** |
| autoApprove | ON |
| confirmedAt | `2026-11-20T14:50:00.000Z` |
| taskId | `task_09aa5295` |

## route_a (selected)

| | |
|--|--|
| deep link | `/van-de/moi` |
| page | IncidentCreateSheet · `#INC-N` / `DES-MOB-INC-FORM` |
| entry | van-de FAB/banner · trang-chu quick → present/navigate full screen sheet · **cấm** bottom-sheet |
| flow | pick (known/unknown) → form → INC-CAP → Primary **Tạo vấn đề** |
| media | PhotoRow → peer `anh-vi-tri` (`openCapture('photo-geo')`) · MediaIds ≤10 |
| gps | GpsBar chốt · deny → `DES-MOB-GPS-DENY` · **cấm** fake |
| offline | Queue `POST incident/incidents` · toast sync · **cấm** fake 200 |
| back | → van-de |
| shell | Tab **giữ** · incident tab active · pack `tabs: none` (`GAP-TAB-01`) |
| OUT | invent tab · `mfeStdUrl` · overwrite `incident-create` / `phan-anh` · invent `VanDeMoiController` · ERP.* |

## Rejected

| Option | Why |
|--------|-----|
| route_b | N/A — no alternate shell |
| route_c | N/A — no web MFE / mfeStdUrl |
