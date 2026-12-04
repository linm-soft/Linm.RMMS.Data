# Action tree — cuc-ke-hoach-thong-tin-detail

| | |
|---|---|
| feature | `cuc-ke-hoach-thong-tin-detail` |
| owner | **this pack** · Chi tiết kế hoạch · `#sc-cuc-ke-hoach-thong-tin-detail` · `data-testid=cuc-ke-hoach-thong-tin-detail` · `PH-10` |
| parent | `cuc-ke-hoach-thong-tin` (list row → detail) |
| web | `PlanInfoDetailPage.tsx` · route `/cuc/ke-hoach/thong-tin/:id` |
| kind | `sheet` |
| taskId | `task_48c1ae69` |

## Tree

```
cuc-ke-hoach-thong-tin
└── cuc-ke-hoach-thong-tin-detail     ← row tap · owner · this turn
    ├── (auth gate / login next)      ← cùng slug chrome · **cấm** enqueue
    ├── (GET detail PH-10)            ← BFF · **cấm** enqueue
    ├── (fields RO / empty / retry)   ← controlHint · **cấm** enqueue
    ├── (back → list)                 ← pop parent · **cấm** enqueue
    └── hoat-dong-ke-hoach-thong-tin-detail  ← twin route cùng page · share · enqueue pending_confirm
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-ke-hoach-thong-tin-detail` | `cuc-ke-hoach-thong-tin` | Row → detail | `/cuc/ke-hoach/thong-tin/:id` · `PH-10` | sheet | unique | — | `planInfoDetailPath` · URL-MAP | list row | **this turn** `task_48c1ae69` |
| `cuc-ke-hoach-thong-tin` | `cuc-ke-hoach` | stay list | after back | list | reuse | `cuc-ke-hoach-thong-tin` (URL-MAP) | — | nav back | **không** |
| `hoat-dong-ke-hoach-thong-tin-detail` | `hoat-dong-ke-hoach-thong-tin` | Twin detail | `/hoat-dong/ke-hoach/thong-tin/:id` | sheet | twin | `cuc-ke-hoach-thong-tin-detail` | `PLAN_INFO_TWIN` · same `PlanInfoDetailPage` | twin list row | **pending_confirm** |
| `dang-nhap` | shell | auth gate | no token → `PLAN_INFO_LOGIN` | auth | reuse | login | — | token miss | **không** enqueue |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Appear GET | load data · cùng slug |
| Field RO display | controlHint · không màn mới |
| Thử lại | re-GET · cùng slug |
| Loading hint | chrome |
| Back | pop parent list |
| Auth redirect | shell gate · không CTA mới |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-ke-hoach-thong-tin-detail` | **pending_confirm** | twin sheet · share page · **cấm** start trước Approve |

## Cấm enqueue

| Control | Why |
|---------|-----|
| GET / retry / fields | cùng slug behavior · GAP-MOB-ACT-07 |
| invent Edit / Save / Progress | web RO · GAP-MOB-ACT-07 |
| invent list search trên detail | owner `cuc-ke-hoach-thong-tin` |
| POST progress/complete | other owners · GAP-MOB-ACT-07 |
| Auto-start twin | GAP-MOB-ACT-06 |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** twin route stamped enqueue.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T20:20:00.000Z |
| contentHash | sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034 |
