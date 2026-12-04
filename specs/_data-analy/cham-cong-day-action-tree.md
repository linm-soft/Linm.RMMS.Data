# Action tree — cham-cong-day

| | |
|---|---|
| feature | `cham-cong-day` |
| owner | **this pack** `DES-MOB-ATT-DAY` · Chi tiết ngày công · `/cham-cong/day/:key` |
| parent | `cham-cong` (`#sc-attendance` · hub) |
| demo | **N/A** · cite `#sc-attendance-day` / peer EN |
| kind | `list` (BY-URL/STATUS) · surface = **screen** |
| packKind | list |
| taskId | `task_98e5a1d4` |

Scan SSOT: BY-URL · parent `cham-cong-action-tree.md`  
Verify: hub day row → push this owner · tap log → `cham-cong-log` sibling.

## Tree

```
field / patrol-home
└── cham-cong                      ← hub DES-MOB-ATT · /cham-cong
    ├── (submit) check-in          ← Chấm vào · cùng slug cham-cong · **cấm** enqueue
    ├── cham-cong-report           ← Báo cáo · sibling · **cấm** start
    └── cham-cong-day              ← owner · DES-MOB-ATT-DAY · **this turn**
        └── cham-cong-log          ← tap lần chấm · /cham-cong/log/:id · sibling · **cấm** start
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cham-cong-day` | `cham-cong` | Tap day row | `/cham-cong/day/:key` · `#sc-attendance-day` | list→screen | unique | peer `attendance-day` | `LinmListRow` · badge | hub 7d list | **this turn** `task_98e5a1d4` |
| `cham-cong` | field/patrol-home | stay hub | after back | hub | reuse | `cham-cong` | — | nav back | **không** |
| `cham-cong-report` | `cham-cong` | Báo cáo | `/cham-cong/report` | list | sibling | — | `LinmHeroAction` ghost | hub | **không** · **cấm** start |
| `cham-cong-log` | `cham-cong-day` | Tap lần chấm | `/cham-cong/log/:id` | sheet | nested sibling | — | list row | day logs | **không** · pending_confirm |
| `supervise-detail` | `supervise` | Tap check-in | GetById 1 log | sheet | unique | — | rich-card | supervise | **không** — **≠** owner |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| GET list filter appear | cùng slug bind · **không** sibling |
| dayHero · summary rows · log rows | display bind |
| Toast err / empty day | feedback |
| Back chevron | chrome nav parent |

## Enqueue sibling

| feature | status |
|---------|--------|
| `cham-cong-report` | pending_confirm · **cấm** start (`GAP-MOB-ACT-06`) |
| `cham-cong-log` | pending_confirm · BY-URL sheet · **cấm** start |
| `supervise-detail` | **khác slug** · GetById 1 log · **cấm** gộp |
| POST check-in | **OUT** · owner `cham-cong` · **cấm** enqueue |
| — new unique | **none** |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-02:** không gộp hub hero/report/supervise-detail.  
**GAP-MOB-ACT-03:** day row owner filled · this turn.  
**GAP-MOB-ACT-04:** share/mapCite stamped · unique owner.  
**GAP-MOB-BFF-01:** không thiếu — GetList live proxy + client filter.  
**GAP-MOB-ACT-06:** không start report/log trong turn data_analy.  
**GAP-MOB-ACT-07:** không enqueue submit POST · GetById primary trên day.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T02:05:00.000Z` |
| versionGate | rechecked |
| contentHash | sha256:cham-cong-day-tree-20261120 |
| taskId | `task_98e5a1d4` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=rechecked -->
