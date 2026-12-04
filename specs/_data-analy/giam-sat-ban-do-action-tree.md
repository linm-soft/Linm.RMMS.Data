# Action tree — giam-sat-ban-do

| | |
|---|---|
| feature | `giam-sat-ban-do` |
| owner | **this pack** route `/giam-sat/ban-do` · Bản đồ giám sát · `SuperviseMapPage` |
| parent | `giam-sat` |
| peer | list `giam-sat` · field map `ban-do-tuan` (**không** gộp) · camera `giam-sat-ban-do-camera` |
| demo | **N/A** |
| kind | `map` |
| taskId | `task_6fbe9f21` |

BY-URL: `/giam-sat/ban-do` → `SuperviseMapPage` · packKind map · **cấm** typed CRUD enqueue.

## Tree

```
giam-sat                      ← list parent
├── giam-sat-ban-do           ← owner · **this turn** · VN `/giam-sat/ban-do`
│   ├── (basemap / locate / sheet / query)  ← cùng slug · **cấm** enqueue
│   ├── (GET patrol/check-ins · gis/tiles)  ← bind · **cấm** enqueue
│   └── giam-sat              ← segment Danh sách · reuse
├── giam-sat-detail           ← RO detail sibling · **không** từ map CTA P1 enqueue
├── ban-do-tuan / patrol-map  ← field «Ca đang chạy» · **không** gộp
├── giam-sat-ban-do-camera    ← sibling camera map · **không** từ CTA này
└── ban-do / gis-map          ← asset map · **không** gộp
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `giam-sat-ban-do` | `giam-sat` | Bản đồ | BY-URL `/giam-sat/ban-do` · SuperviseMapPage | map | shared_action | list segment | MapLibre clip · sheet · TopBar | shell · seg | **this turn** `task_6fbe9f21` |
| `giam-sat` | `giam-sat-ban-do` | Danh sách điểm tuần | segment | list | reuse | list | Segment | pop/nav | **không** |
| `ban-do-tuan` | — | field ca map | BY-URL `/ban-do-tuan` | map | — | clip only | — | — | **không** từ GSBD |
| `giam-sat-ban-do-camera` | — | sibling | BY-URL `/giam-sat/ban-do-camera` | map | — | — | — | — | **không** |
| `ban-do` | — | asset map | BY-URL `/ban-do` | map | — | — | — | — | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Basemap Tiêu chuẩn/Vệ tinh | local tile |
| Locate me | GPS chrome |
| Search / date / Hôm nay | filter · GET rebind |
| Sheet tabs / collapse | chrome |
| Select ca / pin hit | local select |
| GET check-ins / tiles | bind |
| Toast err · empty float | feedback |
| Back / segment list | chrome nav |

## Enqueue sibling

| feature | status |
|---------|--------|
| `giam-sat` / detail / ban-do-tuan / camera map / ban-do | peer/sibling · **cấm** re-enqueue · **cấm** start (`GAP-MOB-ACT-06`) |
| draw / asset geojson / POST check-in | **không** enqueue P1 |
| new unique | **none** |

**GAP-MOB-ACT-01..07:** 1 slug map owner · không gộp field ca · không enqueue chrome/GET · không start sibling.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T22:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-action-tree-20261118 |
| taskId | `task_6fbe9f21` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
