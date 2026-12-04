# Action tree — cuc-tai-san-tra-cuu-detail

| | |
|---|---|
| feature | `cuc-tai-san-tra-cuu-detail` |
| owner | **this pack** · Chi tiết tra cứu tài sản · `#sc-cuc-tai-san-tra-cuu-detail` · `PH-10` |
| parent | `cuc-tai-san-tra-cuu` (list row → detail) |
| web | `AssetSearchDetailPage.tsx` · route `/cuc/tai-san/tra-cuu/:id` |
| kind | `sheet` |
| taskId | `task_9bc547e6` |

## Tree

```
cuc-tai-san
└── cuc-tai-san-tra-cuu
    └── cuc-tai-san-tra-cuu-detail   ← row tap · owner · this turn
        ├── (GET detail)             ← cùng slug · BFF · **cấm** enqueue
        ├── (fields RO hide-null)    ← controlHint · **cấm** enqueue
        ├── (retry)                  ← cùng slug · **cấm** enqueue
        ├── (back)                   ← pop list · **cấm** enqueue
        └── pinMap → gis             ← reuse ban-do/gis · **pending_confirm** · **cấm** auto start
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-tai-san-tra-cuu-detail` | `cuc-tai-san-tra-cuu` | Open detail | list row → `assetSearchDetailPath(id)` · `PH-10` | sheet | unique | — | `InAppLink` / list row | list `cuc-tai-san-tra-cuu` | **this turn** `task_9bc547e6` |
| `cuc-tai-san-tra-cuu` | `cuc-tai-san` hub | stay list | after back | list | reuse | `cuc-tai-san-tra-cuu` (URL-MAP) | — | nav back | **không** (parent reuse) |
| `ban-do` / gis | shell | pin map focus | `assetSearchGisFocus(id)` · `/gis?focus=` | map | reuse | existing gis | `detail.pinMap` | CTA when coords | **pending_confirm** · **cấm** auto start |
| `dang-nhap` | shell | auth gate | no token → `ASSET_SEARCH_LOGIN` | auth | reuse | login | — | token miss | **không** enqueue (chrome gate) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Appear GET | load data · cùng slug |
| Field RO hide-null | controlHint · không màn mới |
| Thử lại | re-GET · cùng slug |
| Loading hint | chrome |
| Back | pop parent list |
| Auth redirect | shell gate · không CTA shippable mới |
| pinMap disabled | thiếu coords · không nav |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-tai-san-tra-cuu-detail` | pending_confirm | twin route cùng page · **cấm** auto start |
| `ban-do` / gis focus | pending_confirm | CTA pinMap · reuse existing map · **cấm** invent new map slug |

## Cấm enqueue

| Control | Why |
|---------|-----|
| GET / retry / fields | cùng slug behavior |
| invent Edit / Save | web RO · GAP-MOB-ACT-07 |
| invent list search trên detail | owner `cuc-tai-san-tra-cuu` |
| invent write road-assets | CRUD ≠ detail sheet |
| invent export | không có trên web toolbar |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** pinMap = reuse gis · không hub CTA mới invent.  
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
| generatedAt | 2026-11-19T05:35:00.000Z |
| contentHash | sha256:cts-detail-action-tree-20261119 |
| versionGate | ok |
| taskId | `task_9bc547e6` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
