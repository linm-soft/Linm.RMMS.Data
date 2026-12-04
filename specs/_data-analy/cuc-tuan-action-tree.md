# Action tree — cuc-tuan (Hub tuần Cục)

| | |
|---|---|
| feature | `cuc-tuan` |
| owner | **this pack** · Patrol hub · `#sc-cuc-tuan` · `LAY-PAT` |
| parent | `cuc-dbvn` rowPatrol · deep-link `/cuc/tuan` · back chrome → `cuc-dbvn` |
| web | `PatrolActivityPage.tsx` · route `/cuc/tuan` · twin `/hoat-dong/tuan` |
| kind | `hub` |
| taskId | `task_0e59f289` |

## Tree

```
cuc-dbvn / deep-link
└── cuc-tuan                         ← kind=hub · LAY-PAT · owner · this turn · auth
    ├── cuc-tuan-tuan-duong          ← tileRoad · **done** (cite)
    ├── cuc-tuan-tuan-kiem            ← tileInspect · **done** (cite)
    └── hoat-dong-tuan               ← twin route cùng page · enqueue pending_confirm
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-tuan` | `cuc-dbvn` / deep-link | Patrol hub | `/cuc/tuan` · `LAY-PAT` · PH-HUB | hub | unique | — | PatrolActivityPage ShotList 2 tiles | rowPatrol / deep-link | **this turn** `task_0e59f289` |
| `cuc-tuan-tuan-duong` | `cuc-tuan` | Road list | `id=road` · `/cuc/tuan/tuan-duong` | list | unique | analy **done** | `patrolRoadListBase` · URL-MAP | hub tile | **không** (đã done · cite) |
| `cuc-tuan-tuan-kiem` | `cuc-tuan` | Inspect list | `id=inspect` · `/cuc/tuan/tuan-kiem` | list | unique | analy **done** | `patrolInspectListBase` · URL-MAP | hub tile | **không** (đã done · cite) |
| `hoat-dong-tuan` | — | Twin hub | `/hoat-dong/tuan` | hub | twin | `cuc-tuan` | same `PatrolActivityPage` | twin route | **pending_confirm** |
| `dang-nhap` | — | Auth gate | login `next=` | sheet | reuse | `dang-nhap` | — | guest open hub | **không** (auth chrome) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / shell stack header | chrome · LOOKUP title |
| tile sub captions | LOOKUP · cùng slug |
| Back → `cuc-dbvn` / `/hoat-dong` | parent nav chrome |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-tuan` | **pending_confirm** | twin hub share page · **cấm** auto start |
| `cuc-tuan-tuan-duong` | **done** (cite) | tile live · analy+pipeline đã ship — **không** re-enqueue |
| `cuc-tuan-tuan-kiem` | **done** (cite) | tile live · analy+pipeline đã ship — **không** re-enqueue |

## Cấm enqueue từ hub `cuc-tuan`

| Control / child | Why |
|-----------------|-----|
| Invent tile thứ 3 / map / journal | **không** có trên web ShotList |
| `cuc-tuan-tuan-*-detail` | thuộc list · không CTA trực tiếp trên hub |
| Field `/tuan-duong` `/tuan-kiem` hubs | khác URL-MAP · ≠ Activity patrol hub |
| Login form submit | GAP-MOB-ACT-07 · auth reuse |
| typed CRUD / export | không có trên hub |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** twin stamped pending_confirm · children cite done.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit / invent tile.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T03:10:13.000Z |
| contentHash | sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa |
| versionGate | ok |
| taskId | `task_0e59f289` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
