# Action tree — cuc-ha-tang

| | |
|---|---|
| feature | `cuc-ha-tang` |
| owner | **this pack** · sheet chi tiết topic · `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail` |
| parent | `cuc-khu` |
| web | `InfraDetailPage.tsx` · `/cuc/:khuKey/ha-tang/:topic` |
| kind | `sheet` |
| taskId | `task_9fd062a5` |

## Tree

```
cuc
└── cuc-khu                         ← hub khu · InfraDashboard overview
    └── cuc-ha-tang                 ← tile topic (+ opt id) · owner · this turn
        ├── (chart + rows)          ← cùng slug · GET detail · **cấm** enqueue
        ├── (retry / empty)         ← cùng slug chrome · **cấm** enqueue
        └── (back)                  ← pop `cuc-khu` · reuse
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-ha-tang` | `cuc-khu` | Open infra topic | `cucPaths.infra` · `InfraDetailPage` | sheet | unique | — | HubTile / KPI open | InfraDashboard | **this turn** `task_9fd062a5` |
| `cuc-khu` | `cuc` | stay hub | after back · overview GET | hub | reuse | `cuc-khu` | — | nav back | **không** |
| `cuc-van-hanh` | `cuc-khu` | ops sibling | `infra.ops` tile | hub | reuse | `cuc-van-hanh` | — | khu ops | **pending_confirm** (không auto start) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Chart Donut/Bar | display · controlHint |
| Detail rows | RO list · không màn mới |
| Retry | re-GET cùng params |
| Empty / error text | chrome |
| Back | pop parent `cuc-khu` |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `cuc-khu` | reuse / pending_confirm | entry + overview owner — **không** start implement trong role này |
| `cuc-van-hanh` | pending_confirm | sibling ops từ khu · URL-MAP riêng |

## Cấm enqueue

| Control | Why |
|---------|-----|
| Overview KPI cards | owner `cuc-khu` · không fork slug |
| `/gis/ha-tang` GIS draw | product khác · **≠** Cục sheet |
| invent write / CRUD | sheet RO · GAP-MOB-ACT |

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
| generatedAt | 2026-11-19T06:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:804f6211646498abed6dfc2b92ff52137b0296f58dcf5f0e5528e9c0768832ea |
| taskId | `task_9fd062a5` |
| status | done |
