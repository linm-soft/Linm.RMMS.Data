# Prototype — giam-sat-ban-do

Design gate: **confirmed** · `design_confirm=approve` · autoApprove=ON · task `task_2f6eec60`

| | |
|--|--|
| Feature | `giam-sat-ban-do` |
| Pack | `map` · RO supervise |
| Demo | **N/A** (hash skip · cấm re-scan) |
| reviewUrl iOS | `ios/index.html#sc-giam-sat-ban-do` |
| reviewUrl Android | `android/index.html#sc-giam-sat-ban-do` |
| Zones | GSBD-00..11 |
| Native | MapLibre clip / BFF MVT · **cấm** WebView · **cấm** mfeStdUrl |

Board: Leaflet stand-in only. Ship = dual native + GET `patrol/check-ins` + `gis/tiles`.
