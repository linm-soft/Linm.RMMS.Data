# Action tree — hoat-dong-tuan (Hub tuần Hoạt động)

| | |
|---|---|
| feature | `hoat-dong-tuan` |
| owner | **this pack** · Patrol hub · `#sc-hoat-dong-tuan` · `LAY-PAT` |
| parent | `hoat-dong` rowPatrol · deep-link `/hoat-dong/tuan` · back chrome → `hoat-dong` |
| web | `PatrolActivityPage.tsx` · route `/hoat-dong/tuan` · twin `/cuc/tuan` |
| kind | `hub` |
| taskId | `task_83f4328a` |

## Tree

```
hoat-dong / deep-link
└── hoat-dong-tuan                    ← kind=hub · LAY-PAT · owner · this turn · auth
    ├── hoat-dong-tuan-tuan-duong    ← tileRoad · pending_confirm (STATUS draft)
    ├── hoat-dong-tuan-tuan-kiem      ← tileInspect · pending_confirm (STATUS draft)
    └── cuc-tuan                      ← twin route cùng page · cite done · không overwrite
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `hoat-dong-tuan` | `hoat-dong` / deep-link | Patrol hub | `/hoat-dong/tuan` · `LAY-PAT` · PH-HUB | hub | twin | cite `cuc-tuan` | PatrolActivityPage ShotList 2 tiles | rowPatrol / deep-link | **this turn** `task_83f4328a` |
| `hoat-dong-tuan-tuan-duong` | `hoat-dong-tuan` | Road list | `id=road` · `/hoat-dong/tuan/tuan-duong` | list | twin | — | `patrolRoadListBase` · URL-MAP | hub tile | **pending_confirm** |
| `hoat-dong-tuan-tuan-kiem` | `hoat-dong-tuan` | Inspect list | `id=inspect` · `/hoat-dong/tuan/tuan-kiem` | list | twin | — | `patrolInspectListBase` · URL-MAP | hub tile | **pending_confirm** |
| `cuc-tuan` | — | Twin hub | `/cuc/tuan` | hub | twin | analy **done** | same `PatrolActivityPage` | twin route | **không** (cite · cấm overwrite) |
| `dang-nhap` | — | Auth gate | login `next=/hoat-dong/tuan` | sheet | reuse | `dang-nhap` | — | guest open hub | **không** (auth chrome) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / shell stack header | chrome · LOOKUP title |
| tile sub captions | LOOKUP · cùng slug |
| Back → `hoat-dong` | parent nav chrome |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-tuan-tuan-duong` | **pending_confirm** | tile live · STATUS draft · **cấm** auto start |
| `hoat-dong-tuan-tuan-kiem` | **pending_confirm** | tile live · STATUS draft · **cấm** auto start |
| `cuc-tuan` | **done** (cite) | twin hub · **không** re-enqueue / overwrite |

## Cấm enqueue từ hub `hoat-dong-tuan`

| Control / child | Why |
|-----------------|-----|
| Invent tile thứ 3 / map / journal | **không** có trên web ShotList |
| `hoat-dong-tuan-tuan-*-detail` | thuộc list · không CTA trực tiếp trên hub |
| Field `/tuan-duong` `/tuan-kiem` hubs | khác URL-MAP · ≠ Activity patrol hub |
| Login form submit | GAP-MOB-ACT-07 · auth reuse |
| typed CRUD / export | không có trên hub |
| Overwrite `cuc-tuan` artifacts | twin cite only |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** siblings pending_confirm · twin cite done.  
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
| generatedAt | 2026-11-20T09:59:29.000Z |
| contentHash | sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4 |
| versionGate | ok |
| taskId | `task_83f4328a` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
