# Action tree — tai-san-thu-thap

| | |
|---|---|
| feature | `tai-san-thu-thap` |
| owner | **this pack** · Thêm tài sản thủ công · `#sc-tai-san-thu-thap` · `AssetCollectPage` |
| parent | `tai-san` (hub tile collect) |
| web | `AssetCollectPage.tsx` · route `/tai-san/thu-thap` |
| kind | `sheet` |
| taskId | `task_0f3a9d7f` |

## Tree

```
tai-san
└── tai-san-thu-thap                 ← hub tile collect · owner · this turn
    ├── (auth gate / login home)     ← cùng slug chrome · **cấm** enqueue
    ├── (catalogs / route search)    ← controlHint / real-data · **cấm** enqueue
    ├── (GPS / photos local)         ← cùng slug · **cấm** enqueue
    ├── (Pattern B + POST create)    ← cùng slug submit · **cấm** enqueue
    ├── (leave modal)                ← chrome · **cấm** enqueue
    └── tai-san                      ← success/cancel back hub · reuse · **không** start
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `tai-san-thu-thap` | `tai-san` | Hub tile → collect sheet | `/tai-san/thu-thap` · `tai-san-thu-thap` | sheet | unique | — | `AssetHubPage` · collect tile | hub `tai-san` | **this turn** `task_0f3a9d7f` |
| `tai-san` | — | stay hub | after success/cancel | hub | reuse | `tai-san` (URL-MAP) | — | nav back | **không** |
| `asset-collect` | `asset-hub` | peer mobile P1 | `#sc-asset-collect` | screen | peer cite | — | CTX peer | — | **không** (không overwrite) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Catalog GET / init | load cùng slug · không màn mới |
| Route SearchInput | filter lookup · không feature mới |
| GPS pin / retry | device · không route mới |
| Photos add local | cùng slug · media GAP · không enqueue media feature |
| Pattern B banner | validate · không feature |
| POST create | submit cùng slug + BFF · **không** feature riêng |
| Leave modal | chrome dirty |
| Toast ok / err | feedback |
| Back / Hủy | pop hub |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| — | — | **none** — success/cancel = reuse hub `tai-san` · media = GAP same-slug |

## Cấm enqueue

| Control | Why |
|---------|-----|
| Invent media upload feature | GAP same-slug · GAP-MOB-ACT-07 |
| Patrol sessions as new page | optional prefill · không enqueue |
| `tai-san-dieu-chinh` / AI / list | khác URL-MAP · không enqueue từ page này |
| Auto-start `tai-san` | GAP-MOB-ACT-06 · reuse only |
| Re-run `asset-collect` P1 pack | peer cite · **không** overwrite |
| Excel / export feature | N/A sheet · GAP-MOB-ACT-07 |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** không sibling mới cần stamp.  
**GAP-MOB-ACT-04:** reuse `tai-san` stamped.  
**GAP-MOB-ACT-07:** không enqueue POST submit / media / Excel.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T20:00:00.000Z` |
| contentHash | sha256:tstt-at-20261119a |
| versionGate | ok |
| taskId | `task_0f3a9d7f` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
