# Action tree — cuc-tuan-tuan-duong-detail

| | |
|---|---|
| feature | `cuc-tuan-tuan-duong-detail` |
| owner | **this pack** · Chi tiết tuần đường · `#sc-cuc-tuan-tuan-duong-detail` · `data-testid=cuc-tuan-tuan-duong-detail` · `PH-10` |
| parent | `cuc-tuan-tuan-duong` (list row → detail) |
| web | `PatrolRoadDetailPage.tsx` · route `/cuc/tuan/tuan-duong/:id` |
| kind | `sheet` |
| taskId | `task_c1659201` |

## Tree

```
cuc-tuan-tuan-duong
└── cuc-tuan-tuan-duong-detail     ← row tap · owner · this turn
    ├── (auth gate / login next)  ← cùng slug chrome · **cấm** enqueue
    ├── (GET detail PH-10)        ← BFF · **cấm** enqueue
    ├── (fields RO hide-null / empty / retry)  ← controlHint · **cấm** enqueue
    ├── (back → list)             ← pop parent · **cấm** enqueue
    └── hoat-dong-tuan-tuan-duong-detail  ← twin route cùng page · share · enqueue pending_confirm
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-tuan-tuan-duong-detail` | `cuc-tuan-tuan-duong` | Row → detail | `/cuc/tuan/tuan-duong/:id` · `PH-10` | sheet | unique | — | `patrolRoadDetailPath` · URL-MAP | list row | **this turn** `task_c1659201` |
| `cuc-tuan-tuan-duong` | `cuc-tuan` | stay list | after back | list | reuse | `cuc-tuan-tuan-duong` (URL-MAP) | — | nav back | **không** |
| `hoat-dong-tuan-tuan-duong-detail` | `hoat-dong-tuan-tuan-duong` | Twin detail | `/hoat-dong/tuan/tuan-duong/:id` | sheet | twin | `cuc-tuan-tuan-duong-detail` | `PATROL_ROAD_TWIN` · same `PatrolRoadDetailPage` | twin list row | **pending_confirm** |
| `dang-nhap` | shell | auth gate | no token → `PATROL_ROAD_LOGIN` | auth | reuse | login | — | token miss | **không** enqueue |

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
| `hoat-dong-tuan-tuan-duong-detail` | **pending_confirm** | twin sheet · share page · **cấm** start trước Approve |

## Cấm enqueue

| Control | Why |
|---------|-----|
| GET / retry / fields | cùng slug behavior · GAP-MOB-ACT-07 |
| invent Edit / Save / Check-in | web RO · GAP-MOB-ACT-07 |
| invent list search trên detail | owner `cuc-tuan-tuan-duong` |
| POST check-ins / journal / book-sign | other owners · GAP-MOB-ACT-07 |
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
| generatedAt | `2026-11-19T00:50:00.000Z` |
| contentHash | sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149 |
| taskId | `task_c1659201` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
