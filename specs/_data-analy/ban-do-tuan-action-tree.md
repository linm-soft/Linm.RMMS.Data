# Action tree — ban-do-tuan

| | |
|---|---|
| feature | `ban-do-tuan` |
| owner | **this pack** route `/ban-do-tuan` · Bản đồ tuần · `PatrolMapPage` |
| parent | `tuan-duong` / `patrol-home` |
| peer | `patrol-map` (same patrol overlay · **reuse** · **cấm** fork) |
| demo | **N/A** |
| kind | `map` |
| taskId | `task_1dd64697` |

BY-URL: `/ban-do-tuan` → `PatrolMapPage` · packKind map · **cấm** typed CRUD enqueue.

## Tree

```
tuan-duong / patrol-home      ← hub
├── ban-do-tuan               ← owner · **this turn** · VN `/ban-do-tuan`
│   ├── (basemap / legend / locate / next)  ← cùng slug · **cấm** enqueue
│   ├── (GET sessions / check-ins / plan-points / tiles) ← bind · **cấm** enqueue
│   ├── tuan-duong / patrol-home            ← back · reuse
│   └── tuan-duong-diem-tuan / check-in     ← Ghi điểm tuần · sibling · **cấm** embed
├── patrol-map                ← peer same surface · shared_action reuse · **không** re-enqueue
├── ban-do / gis-map          ← sibling asset map · **không** gộp
└── web-rmms-patrol-map       ← web phone peer · cite only
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `ban-do-tuan` | `tuan-duong` | Bản đồ ca / Tiếp tục bản đồ | BY-URL `/ban-do-tuan` · PatrolMapPage | map | shared_action | peer `patrol-map` | MapLibre clip · chips · TopBar | hub · shell | **this turn** `task_1dd64697` |
| `patrol-map` | — | peer overlay | peer CTX | map | reuse | `ban-do-tuan` | same BFF | same screen family | **không** |
| `tuan-duong` / `patrol-home` | `ban-do-tuan` | Back | nav | hub | reuse | hub | TopBar | pop | **không** |
| `tuan-duong-diem-tuan` | `ban-do-tuan` | Ghi điểm tuần | trailing | sheet | sibling | check-in | TextButton | toast/nav | **không** từ map pack |
| `ban-do` | — | sibling asset map | BY-URL `/ban-do` | map | — | — | — | — | **không** từ ban-do-tuan |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Basemap Tiêu chuẩn/Vệ tinh | local tile |
| Vị trí của tôi | GPS chrome |
| Legend isolate | local |
| Next card | bind |
| Ghim vị trí hiện tại | GPS + opt chainage GET |
| GET sessions/check-ins/plan-points/tiles | bind |
| Toast err | feedback |
| Back | chrome nav |

## Enqueue sibling

| feature | status |
|---------|--------|
| `patrol-map` / hub / check-in sheet | đã / peer · **cấm** re-enqueue · **cấm** start (`GAP-MOB-ACT-06`) |
| `ban-do` | sibling asset map · **không** từ CTA ban-do-tuan |
| draw / heatmap / TS overlay / tracks P2 | **không** enqueue P1 |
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
| generatedAt | 2026-11-18T19:40:00.000Z |
| versionGate | ok |
| contentHash | sha256:ban-do-tuan-action-tree-20261118 |
| taskId | `task_1dd64697` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
