# Action tree — cuc-khu

| | |
|---|---|
| feature | `cuc-khu` |
| owner | **this pack** · hub một khu · `#sc-cuc-khu` · `data-testid=cuc-khu` |
| parent | `cuc` / `cuc-dbvn` (board entry) |
| web | `CucKhuPage.tsx` · `InfraDashboard.tsx` · `/cuc/:khuKey` |
| kind | `hub` |
| taskId | `task_b283a3bb` |

## Tree

```
cuc / cuc-dbvn
└── cuc-khu                         ← hub khu · owner · this turn
    ├── (seg work / area)           ← cùng slug · qs mat · **cấm** enqueue
    ├── (KPI / donut / office)      ← cùng slug · GET infra · **cấm** enqueue
    ├── (routes area)               ← cùng slug · GET zone routes · **cấm** enqueue
    ├── (retry / empty)             ← cùng slug chrome · **cấm** enqueue
    ├── cuc-ha-tang                 ← tile topic (+ opt id) · sibling
    └── cuc-van-hanh                ← OpsCriterion · sibling
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-khu` | `cuc` | Open khu hub | `cucPaths.khu` · `CucKhuPage` | hub | unique | — | Zone card / deep-link | board | **this turn** `task_b283a3bb` |
| `cuc-ha-tang` | `cuc-khu` | Open infra topic | `cucPaths.infra` | sheet | reuse | `cuc-ha-tang` | HubTile / legend / summary | InfraDashboard | **pending_confirm** (không auto start) |
| `cuc-van-hanh` | `cuc-khu` | Open ops | `cucPaths.ops` | hub | reuse | `cuc-van-hanh` | OpsCriterion | InfraDashboard | **pending_confirm** (không auto start) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Segment work/area | face local · qs `mat` |
| KPI / Donut / Office / Summary display | RO overview · controlHint |
| Area route list | RO · không màn mới |
| Retry | re-GET cùng code |
| Empty / error text | chrome |
| Back | pop parent board |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `cuc-ha-tang` | pending_confirm / reuse analy | sheet detail · URL-MAP riêng · **không** start implement trong role này |
| `cuc-van-hanh` | pending_confirm / reuse analy | ops hub · URL-MAP riêng |

## Cấm enqueue

| Control | Why |
|---------|-----|
| Face segment | same-slug chrome |
| GET dashboard / detail bodies | owner sibling · không fork |
| `/gis/ha-tang` GIS | product khác · **≠** Cục hub |
| invent write / CRUD | hub RO · GAP-MOB-ACT |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** siblings stamped pending_confirm.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit (không có submit).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T11:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:ed5f5c397e817f1199013e77f8640c9e682bc55fc811c5eab98697b402b880e2 |
| taskId | `task_b283a3bb` |
| status | done |
