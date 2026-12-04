# Action tree — giam-sat-ban-do-camera

| | |
|---|---|
| feature | `giam-sat-ban-do-camera` |
| owner | **this pack** route `/giam-sat/ban-do-camera` · Bản đồ camera · `SuperviseCameraMapPage` |
| parent | `trang-chu` / `giam-sat` hub |
| peer | desktop `gis-camera-map` (**không** gộp wall) · patrol map `giam-sat-ban-do` · CRUD `camera-connect` |
| demo | **N/A** |
| kind | `map` |
| taskId | `task_f525b5d4` |

BY-URL: `/giam-sat/ban-do-camera` → `SuperviseCameraMapPage` · packKind map · **cấm** typed CRUD enqueue.

## Tree

```
trang-chu                     ← home tile gridCameraMap
├── giam-sat-ban-do-camera    ← owner · **this turn** · VN `/giam-sat/ban-do-camera`
│   ├── (basemap / locate / sheet / search / page)  ← cùng slug · **cấm** enqueue
│   ├── (GET cameras · gis/tiles · live start/hb/stop)  ← bind · **cấm** enqueue
│   └── dang-nhap             ← guest gate · reuse
├── giam-sat-ban-do           ← sibling patrol map · **không** gộp
├── gis-camera-map            ← desktop wall+map · **không** gộp / enqueue
├── camera-connect            ← CRUD owner · **không** từ CTA map
└── ban-do / gis-map          ← asset map · **không** gộp
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `giam-sat-ban-do-camera` | `trang-chu` | Bản đồ camera | BY-URL `/giam-sat/ban-do-camera` · SuperviseCameraMapPage | map | shared_action | home tile | MapLibre clip · sheet · slide live · TopBar | shell · home | **this turn** `task_f525b5d4` |
| `dang-nhap` | `giam-sat-ban-do-camera` | Đăng nhập | gate | sheet | reuse | auth | — | guest | **không** |
| `giam-sat-ban-do` | — | patrol map | BY-URL `/giam-sat/ban-do` | map | — | clip only | — | — | **không** từ GSCAM |
| `gis-camera-map` | — | desktop wall | `/gis/camera` | map | — | cameras API | — | — | **không** |
| `camera-connect` | — | CRUD | `/camera` | form | — | — | — | — | **không** |
| `ban-do` | — | asset map | BY-URL `/ban-do` | map | — | — | — | — | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Basemap Tiêu chuẩn/Vệ tinh | local tile |
| Locate me | GPS chrome |
| Search / Xem thêm | filter · GET rebind |
| Select cam / pin hit / Đóng | local select · live |
| GET cameras / tiles / geojson | bind |
| Live start/heartbeat/stop | same slug lease |
| Toast err · empty sheet · Retry | feedback |
| Back / login gate | chrome nav |

## Enqueue sibling

| feature | status |
|---------|--------|
| `trang-chu` / `giam-sat-ban-do` / `gis-camera-map` / `camera-connect` / `ban-do` | peer/sibling · **cấm** re-enqueue · **cấm** start (`GAP-MOB-ACT-06`) |
| wall pool · events totals · camera CRUD | **không** enqueue P1 |
| new unique | **none** |

**GAP-MOB-ACT-01..07:** 1 slug map owner · không gộp wall/patrol · không enqueue chrome/GET/live · không start sibling.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T00:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-camera-action-tree-20261119 |
| taskId | `task_f525b5d4` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
