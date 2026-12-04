# route_confirm — phan-anh

| Field | Value |
|-------|-------|
| feature | `phan-anh` |
| packKind | `sheet` |
| decision | **route_a** |
| autoApprove | ON |
| confirmedAt | `2026-11-20T13:15:00.000Z` |
| taskId | `task_9c2be964` |

## route_a (selected)

| | |
|--|--|
| deep link | `/phan-anh` |
| page | FieldReflectSheet · `#FR-REFLECT` / `FR-00` · `DES-MOB-FIELD-REFLECT` |
| entry | Field hub → present/navigate full screen sheet · **cấm** bottom-sheet |
| flow | pick (known/unknown) → form → Primary **Tạo vấn đề** |
| media | PhotoRow → peer `anh-vi-tri` (`openCapture('photo-geo')`) · MediaIds ≤10 |
| gps | GpsBar chốt · deny → `DES-MOB-GPS-DENY` · **cấm** fake |
| offline | Queue `POST incident/incidents` · toast sync · **cấm** fake 200 |
| shell | Tab **giữ** · pack `tabs: none` (`GAP-TAB-01`) |
| OUT | invent tab · `mfeStdUrl` · overwrite `field-reflect` / `van-de-moi` · invent `PhanAnhController` · ERP.* |

## Rejected

| Option | Why |
|--------|-----|
| route_b | N/A — no alternate shell |
| route_c | N/A — no web MFE / mfeStdUrl |
