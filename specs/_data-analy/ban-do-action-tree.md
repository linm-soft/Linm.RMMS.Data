# Action tree — ban-do

| | |
|---|---|
| feature | `ban-do` |
| owner | **this pack** route `/ban-do` · Bản đồ tài sản · `GisMapPage` |
| parent | `tai-san` / `asset-hub` |
| peer | `gis-map` (same GIS overlay · **reuse** · **cấm** fork) |
| demo | **N/A** |
| kind | `map` |
| taskId | `task_b71109b8` |

BY-URL: `/ban-do` → `GisMapPage` · packKind map · **cấm** typed CRUD enqueue.

## Tree

```
tai-san / asset-hub           ← hub
├── ban-do                    ← owner · **this turn** · VN `/ban-do`
│   ├── (basemap / legend / fit / search)  ← cùng slug · **cấm** enqueue
│   ├── (GET geojson / tiles / clusters)   ← bind · **cấm** enqueue
│   ├── asset-hub / tai-san                ← back · reuse
│   └── tai-san-danh-sach / asset          ← Android Danh sách · reuse
├── gis-map                   ← peer same surface · shared_action reuse · **không** re-enqueue
├── asset-detail / tai-san-*  ← Ghim → ban-do · reuse entry
├── van-de / incident-*       ← CTA Bản đồ · shared_action
└── ban-do-tuan / patrol-map  ← sibling map · **không** gộp
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `ban-do` | `tai-san` | Bản đồ / Xem trên bản đồ | BY-URL `/ban-do` · GisMapPage | map | shared_action | peer `gis-map` | MapLibre clip · chips · TopBar | hub · shell route | **this turn** `task_b71109b8` |
| `gis-map` | — | peer overlay | peer CTX | map | reuse | `ban-do` | same BFF | same screen family | **không** |
| `tai-san` / `asset-hub` | `ban-do` | Back | nav | hub | reuse | hub | TopBar | pop | **không** |
| `tai-san-danh-sach` | `ban-do` | Danh sách | Android trailing | list | reuse | list | TextButton | Android | **không** |
| `asset-detail` | — | Ghim trên bản đồ | Primary → ban-do | map | shared_action | `ban-do` | PrimaryButton | detail | **không** |
| `van-de` / detail | — | Bản đồ CTA | → ban-do | map | shared_action | owner | Segment/Secondary | list/detail | **không** |
| `ban-do-tuan` | — | sibling | BY-URL `/ban-do-tuan` | map | — | — | — | — | **không** từ ban-do |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Basemap Tiêu chuẩn/Vệ tinh | local tile |
| Fit toàn tuyến | local camera |
| Legend isolate | local |
| Search | input/filter |
| Lớp toast | chrome P1 |
| GET geojson/tiles/clusters/focus | bind |
| Toast err | feedback |
| Back | chrome nav |

## Enqueue sibling

| feature | status |
|---------|--------|
| `gis-map` / hub / list / detail / van-de | đã / peer · **cấm** re-enqueue · **cấm** start (`GAP-MOB-ACT-06`) |
| `ban-do-tuan` | sibling · **không** từ CTA ban-do |
| draw / heatmap / Twin / layers sheet P2 | **không** enqueue P1 |
| new unique | **none** |

**GAP-MOB-ACT-01..07:** 1 slug map owner · không gộp · không enqueue chrome/GET · không start sibling.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T16:25:07.000Z |
| versionGate | ok |
| contentHash | sha256:ban-do-action-tree-20261118 |
| taskId | `task_b71109b8` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
