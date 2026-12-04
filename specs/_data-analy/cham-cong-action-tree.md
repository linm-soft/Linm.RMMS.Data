# Action tree — cham-cong

| | |
|---|---|
| feature | `cham-cong` |
| owner | **push from Field/patrol hub** · `#sc-attendance` · `/cham-cong` |
| reuse | patrol segment **Chấm công** · peer EN `attendance` |
| demo | **N/A** · cite DES-MOB-ATT / ATT-01 |
| kind | hub |
| packKind | hub |
| taskId | `task_aeaa739b` |

## Tree

```
field / patrol-home
└── cham-cong                 ← segment/entry Chấm công · DES-MOB-ATT · push /cham-cong
cham-cong
├── (submit) check-in         ← Chấm vào · cùng slug · POST API · **cấm** sibling enqueue
├── cham-cong-report          ← Báo cáo · push /cham-cong/report · sibling
├── cham-cong-day             ← tap day row · push /cham-cong/day/:key · sibling
│   └── cham-cong-log         ← tap lần chấm · push /cham-cong/log/:id · nested sibling
└── (pop) patrol-home         ← segment Tuần đường · không task mới
```

## Rows

| feature | parent | action | demoRel | kind | share | mapCite | usedOn |
|---------|--------|--------|---------|------|-------|---------|--------|
| `cham-cong` | field/patrol-home | Entry Chấm công | ATT-01 / `#sc-attendance` | hub | unique | `LinmSegment` idx 1 / Field tile | hub owner |
| `cham-cong-report` | `cham-cong` | Báo cáo | `/cham-cong/report` | list | sibling | `LinmHeroAction` ghost | BY-URL |
| `cham-cong-day` | `cham-cong` | Tap day | `/cham-cong/day/:key` | list | sibling | `LinmListRow` | BY-URL |
| `cham-cong-log` | `cham-cong-day` | Tap lần chấm | `/cham-cong/log/:id` | sheet | nested | list row | BY-URL |

## Enqueue sibling (pending_confirm · cấm auto start)

| feature | status | note |
|---------|--------|------|
| `cham-cong-report` | pending_confirm | BY-URL list · client aggregate · API report MISSING |
| `cham-cong-day` | pending_confirm | BY-URL list · filter dayKey |
| `cham-cong-log` | pending_confirm | BY-URL sheet · GetById RO |

## Cấm enqueue

| Control | Why |
|---------|-----|
| Chấm vào | submit/API · **GAP-MOB-ACT-07** · cùng slug |
| Segment Tuần đường / back | pop parent · không task mới |
| Supervise / zone / Face-NFC | out of slug |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T17:05:00.000Z |
| contentHash | sha256:cham-cong-mobile-tree-20261119 |
