# Action tree — cuc-mang-luoi-detail

| | |
|---|---|
| feature | `cuc-mang-luoi-detail` |
| owner | **this pack** · Chi tiết tuyến · `#sc-cuc-mang-luoi-detail` · `PH-10` |
| parent | `cuc-mang-luoi` (list row → detail) |
| web | `NetDetailPage.tsx` · route `/cuc/mang-luoi/:id` |
| kind | `sheet` |
| taskId | `task_6ef51e8b` |

## Tree

```
cuc-mang-luoi
└── cuc-mang-luoi-detail     ← row tap · owner · this turn
    ├── (GET detail)         ← cùng slug · BFF · **cấm** enqueue
    ├── (fields RO)          ← controlHint · **cấm** enqueue
    ├── (retry)              ← cùng slug · **cấm** enqueue
    └── (back)               ← pop list · **cấm** enqueue
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-mang-luoi-detail` | `cuc-mang-luoi` | Open detail | `NetListPage` row → `netDetail(id)` · `PH-10` | sheet | unique | — | `InAppLink` / list row | list `cuc-mang-luoi` | **this turn** `task_6ef51e8b` |
| `cuc-mang-luoi` | `cuc` (hub door net) | stay list | after back | list | reuse | `cuc-mang-luoi` (URL-MAP) | — | nav back | **không** (parent reuse) |
| `dang-nhap` | shell | auth gate | no token → `netLogin` | auth | reuse | login | — | token miss | **không** enqueue (chrome gate · không CTA mới) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Appear GET | load data · cùng slug |
| Field RO display | controlHint · không màn mới |
| Thử lại | re-GET · cùng slug |
| Loading hint | chrome |
| Back | pop parent list |
| Auth redirect | shell gate · không CTA shippable mới trên detail |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| — | none | **không** CTA mở màn mới trên web detail · parent list đã map URL-MAP |

## Cấm enqueue

| Control | Why |
|---------|-----|
| GET / retry / fields | cùng slug behavior |
| invent Edit / Save | web RO · GAP-MOB-ACT-07 |
| invent list search trên detail | owner `cuc-mang-luoi` |
| invent write road-routes | catalog CRUD ≠ detail sheet |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** không hub CTA mới trên surface.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit (không có submit).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T17:18:35.000Z |
| contentHash | sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9 |
