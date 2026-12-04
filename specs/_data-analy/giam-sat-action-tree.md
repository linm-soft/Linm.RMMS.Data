# Action tree — giam-sat (Giám sát list `/giam-sat`)

| | |
|---|---|
| feature | `giam-sat` |
| owner | **this pack** · `#sc-giam-sat` · zones SUP-01…10 |
| parent | home / Field / Cuc |
| web | `WebRmmsSupervise/SuperviseListPage.tsx` · `/giam-sat` |
| kind | `list` |
| taskId | `task_88dfa348` |

## Tree

```
home / field / cuc
└── giam-sat                         ← kind=list · SUP-* · owner · this turn · auth
    ├── (guest / loading / error)   ← chrome · **cấm** enqueue
    ├── (filter sheet / chips)      ← same-slug · **cấm** enqueue
    ├── (summary + group drill)     ← same-slug query · **cấm** enqueue
    ├── (rich cards + load-more)    ← same-slug Live · **cấm** enqueue
    ├── giam-sat-ban-do             ← segMap · pending_confirm / cite
    ├── giam-sat-detail             ← card tap · pending_confirm / cite
    ├── giam-sat-tuan-duong         ← home tile peer · cite (không auto)
    ├── giam-sat-tuan-kiem          ← home tile peer · cite
    ├── giam-sat-tk-gs-td           ← journal peer · cite
    ├── giam-sat-ban-do-camera      ← home tile peer · cite
    └── giam-sat-tai-san            ← home tile peer · cite
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `giam-sat` | home/field | Giám sát list | `/giam-sat` · SUP-* | list | unique | ≠ legacy `supervise` attendance | SuperviseListPage + check-ins | home / cuc | **this turn** `task_88dfa348` |
| `giam-sat-ban-do` | `giam-sat` | Bản đồ giám sát | segMap · `/giam-sat/ban-do` | map | unique | STATUS map | SuperviseMapPage | segment | **cite** (analy done) · **không** re-run |
| `giam-sat-detail` | `giam-sat` | Chi tiết điểm | card · `/giam-sat/:id` | sheet | unique | detail pack | SuperviseDetailPage | card | **pending_confirm** |
| `giam-sat-tuan-duong` | home | Tuần đường list | tile | list | unique | child list | SuperviseRoadPage | home | cite / pending |
| `giam-sat-tuan-kiem` | home | Tuần kiểm list | tile | list | unique | child list | SuperviseInspectPage | home | cite / pending |
| `giam-sat-tai-san` | home | Tài sản dash | tile | hub | unique | STATUS hub | SuperviseAssetDashPage | home | cite (done) |
| `giam-sat-ban-do-camera` | home | Camera map | tile | map | unique | STATUS | SuperviseCameraMapPage | home | cite (done) |
| `dang-nhap` | — | Guest CTA | login | sheet | reuse | auth | — | guest | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| title / navBack / navFilter | shell chrome |
| filter sheet fields / Apply/Today/Clear | same-slug query |
| chip row | display |
| summary cells / group names | query `group` · không route mới |
| card fields / thumb / load-more | display Live |
| loading / empty / error / retry | chrome |
| segList (on) | this surface |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `giam-sat-detail` | **pending_confirm** | card `/giam-sat/:id` · **cấm** auto start trong task data_analy |
| `giam-sat-ban-do` | cite STATUS | segment Bản đồ · analy đã có |
| child lists / maps / hub | cite | home tiles · **không** fork vào list owner |

## Cấm enqueue từ list `giam-sat`

| Control / child | Why |
|-----------------|-----|
| legacy `supervise` | khác SSOT attendance-logs · English slug |
| invent check-in write | POST = tuần đường / ca owner |
| embed map / camera on list | GAP-MOB-ACT-07 · sibling only |
| typed CRUD / export | pack list · web không |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** siblings stamped · map/detail cite.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue filter/summary/loading.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T03:24:56.000Z |
| versionGate | ok |
| taskId | `task_88dfa348` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
