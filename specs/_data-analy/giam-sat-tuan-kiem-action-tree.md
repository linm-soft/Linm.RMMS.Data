# Action tree — giam-sat-tuan-kiem (list `/giam-sat/tuan-kiem`)

| | |
|---|---|
| feature | `giam-sat-tuan-kiem` |
| owner | **this pack** · `/giam-sat/tuan-kiem` · zones SUP-01…10 · `patrolType=Tuần kiểm` |
| parent | home tile / field / cuc / roleEntry |
| web | `WebRmmsActivity/SuperviseSplitPage.tsx` · `SuperviseInspectPage` · `/giam-sat/tuan-kiem` |
| kind | `list` |
| taskId | `task_0485df8a` |

## Tree

```
home / field / cuc
└── giam-sat-tuan-kiem               ← kind=list · SUP-* · owner · this turn · auth · type=Tuần kiểm
    ├── (guest / loading / error)   ← chrome · **cấm** enqueue
    ├── (filter sheet / chips)      ← same-slug · scope supervise-inspect · **cấm** enqueue
    ├── (summary + group drill)     ← same-slug query · **cấm** enqueue
    ├── (rich cards + load-more)    ← same-slug Live · **cấm** enqueue
    ├── giam-sat-ban-do             ← segMap · cite / pending_confirm
    ├── giam-sat-detail             ← card tap · pending_confirm / cite
    ├── giam-sat                    ← peer root list · cite (không overwrite)
    ├── giam-sat-tuan-duong         ← peer road split · cite
    ├── tuan-kiem                   ← hub field · cite (≠ this list)
    └── giam-sat-tk-gs-td           ← journal peer · cite (≠ this list)
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `giam-sat-tuan-kiem` | home/field | Giám sát tuần kiểm list | `/giam-sat/tuan-kiem` · SUP-* | list | unique | ≠ root `giam-sat` · ≠ road · ≠ hub · ≠ journal | SuperviseInspectPage + check-ins+type | home tile | **this turn** `task_0485df8a` |
| `giam-sat-ban-do` | `giam-sat-tuan-kiem` | Bản đồ giám sát | segMap · `/giam-sat/ban-do` | map | unique | STATUS map | SuperviseMapPage | segment | **cite** · **không** re-run |
| `giam-sat-detail` | `giam-sat-tuan-kiem` | Chi tiết điểm | card · `/giam-sat/:id` | sheet | unique | detail pack | SuperviseDetailPage | card | **pending_confirm** |
| `giam-sat` | home | Giám sát root | tile | list | unique | STATUS | SuperviseListPage | home | cite |
| `giam-sat-tuan-duong` | home | Tuần đường list | tile | list | unique | peer split | SuperviseRoadPage | home | cite |
| `tuan-kiem` | home | Hub tuần kiểm | tile | hub | unique | field hub | InspectHubPage | home | cite |
| `giam-sat-tk-gs-td` | home | Journal | tile | list | unique | journal | SuperviseRoadJournalPage | home | cite |
| `dang-nhap` | — | Guest CTA | login | sheet | reuse | auth | — | guest | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| title / navBack / navFilter | shell chrome |
| filter sheet fields / Apply/Today/Clear | same-slug query · scope `supervise-inspect` |
| chip row | display |
| summary cells / group names | query `group` · không route mới |
| card fields / thumb / load-more | display Live |
| loading / empty / error / retry | chrome |
| segList (on) | this surface |
| patrolType lock | query constant · không route |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `giam-sat-detail` | **pending_confirm** | card `/giam-sat/:id` · **cấm** auto start trong task data_analy |
| `giam-sat-ban-do` | cite STATUS | segment Bản đồ · analy đã có |
| peer root / road / hub / journal | cite | **không** fork vào slug owner |

## Cấm enqueue từ list `giam-sat-tuan-kiem`

| Control / child | Why |
|-----------------|-----|
| legacy `supervise` | khác SSOT attendance-logs |
| invent check-in write | POST = tuần kiểm / ca owner |
| embed map / camera / hub / journal on list | GAP-MOB-ACT-07 · sibling only |
| typed CRUD / export | pack list · web không |
| overwrite `giam-sat` / `giam-sat-tuan-duong` / `tuan-kiem` | peer unique packs |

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
| generatedAt | 2026-11-20T07:15:00.000Z |
| versionGate | ok |
| taskId | `task_0485df8a` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
