# Action tree — cuc-tuan-tuan-kiem-detail

| | |
|---|---|
| feature | `cuc-tuan-tuan-kiem-detail` |
| owner | **this pack** · Chi tiết phát hiện · `#sc-cuc-tuan-tuan-kiem-detail` · `data-testid=cuc-tuan-tuan-kiem-detail` · `PH-10` |
| parent | `cuc-tuan-tuan-kiem` (list row → detail) |
| web | `PatrolInspectDetailPage.tsx` · route `/cuc/tuan/tuan-kiem/:id` |
| kind | `sheet` |
| taskId | `task_654f9f30` |

## Tree

```
cuc-tuan-tuan-kiem
└── cuc-tuan-tuan-kiem-detail     ← row tap · owner · this turn
    ├── (auth gate / login next)  ← cùng slug chrome · **cấm** enqueue
    ├── (GET detail PH-10)        ← BFF · **cấm** enqueue
    ├── (fields RO hide-null / empty / retry)  ← controlHint · **cấm** enqueue
    ├── (back → list)             ← pop parent · **cấm** enqueue
    └── hoat-dong-tuan-tuan-kiem-detail  ← twin route cùng page · share · enqueue pending_confirm
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-tuan-tuan-kiem-detail` | `cuc-tuan-tuan-kiem` | Row → detail | `/cuc/tuan/tuan-kiem/:id` · `PH-10` | sheet | unique | — | `patrolInspectDetailPath` · URL-MAP | list row | **this turn** `task_654f9f30` |
| `cuc-tuan-tuan-kiem` | `cuc-tuan` | stay list | after back | list | reuse | `cuc-tuan-tuan-kiem` (URL-MAP) | — | nav back | **không** |
| `hoat-dong-tuan-tuan-kiem-detail` | `hoat-dong-tuan-tuan-kiem` | Twin detail | `/hoat-dong/tuan/tuan-kiem/:id` | sheet | twin | `cuc-tuan-tuan-kiem-detail` | `PATROL_INSPECT_TWIN` · same `PatrolInspectDetailPage` | twin list row | **pending_confirm** |
| `dang-nhap` | shell | auth gate | no token → `PATROL_INSPECT_LOGIN` | auth | reuse | login | — | token miss | **không** enqueue |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Appear GET | load data · cùng slug |
| Field RO hide-null | controlHint · không màn mới |
| Thử lại | re-GET · cùng slug |
| Loading hint | chrome |
| Back | pop parent list |
| Auth redirect | shell gate · không CTA mới |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-tuan-tuan-kiem-detail` | **pending_confirm** | twin sheet · share page · **cấm** start trước Approve |

## Cấm enqueue

| Control | Why |
|---------|-----|
| GET / retry / fields | cùng slug behavior · GAP-MOB-ACT-07 |
| invent Edit / Save / Recheck | web RO · GAP-MOB-ACT-07 |
| invent list search trên detail | owner `cuc-tuan-tuan-kiem` |
| POST findings / recheck / assign | other owners · GAP-MOB-ACT-07 |
| Auto-start twin | GAP-MOB-ACT-06 |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** twin route stamped enqueue.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T02:41:47.000Z` |
| contentHash | sha256:cttkd-detail-analy-20261119-024147 |
| taskId | `task_654f9f30` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
