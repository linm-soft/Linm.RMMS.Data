# Action tree — cuc-tai-san-tra-cuu

| | |
|---|---|
| feature | `cuc-tai-san-tra-cuu` |
| owner | **this pack** · Tra cứu tài sản list · `#sc-cuc-tai-san-tra-cuu` · `data-testid=cuc-tai-san-tra-cuu` |
| parent | `cuc-tai-san` (hub row `data-field=assetSearch`) |
| web | `AssetSearchListPage.tsx` · route `/cuc/tai-san/tra-cuu` |
| kind | `list` |
| taskId | `task_6da9e80b` |

## Tree

```
cuc-tai-san
└── cuc-tai-san-tra-cuu              ← hub «Tra cứu, thống kê tài sản» · owner · this turn
    ├── (auth gate / login next)   ← cùng slug chrome · **cấm** enqueue
    ├── (search PH-02 / GET list)  ← controlHint / real-data · **cấm** enqueue
    ├── (pager / empty / retry)    ← cùng slug · **cấm** enqueue
    ├── cuc-tai-san-tra-cuu-detail ← row tap → /:id · enqueue pending_confirm
    └── hoat-dong-tai-san-tra-cuu  ← twin route cùng page · share · enqueue pending_confirm
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-tai-san-tra-cuu` | `cuc-tai-san` | Hub assetSearch → list | `/cuc/tai-san/tra-cuu` · `cuc-tai-san-tra-cuu` | list | unique | — | `AssetHubPage` `data-field=assetSearch` · `ASSET_SEARCH_PRODUCT` | hub `cuc-tai-san` | **this turn** `task_6da9e80b` |
| `cuc-tai-san-tra-cuu-detail` | `cuc-tai-san-tra-cuu` | Row → detail | `/cuc/tai-san/tra-cuu/:id` | sheet | unique | — | `assetSearchDetailPath` · URL-MAP | list row | **pending_confirm** |
| `hoat-dong-tai-san-tra-cuu` | `hoat-dong-tai-san` | Twin list | `/hoat-dong/tai-san/tra-cuu` | list | twin | `cuc-tai-san-tra-cuu` | `ASSET_SEARCH_TWIN` · same `AssetSearchListPage` | twin hub | **pending_confirm** |
| `cuc-tai-san` | — | stay hub | after back | hub | reuse | `cuc-tai-san` (URL-MAP) | — | nav back | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Search draft/submit | filter cùng slug · không màn mới |
| List GET / pager | display · không route mới |
| Empty / error / retry | cùng slug behavior |
| Auth redirect | chrome · không feature mới |
| Back | pop parent hub |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `cuc-tai-san-tra-cuu-detail` | **pending_confirm** | row tap URL-MAP sheet · GET `{id}` |
| `hoat-dong-tai-san-tra-cuu` | **pending_confirm** | twin list · share page · **cấm** start trước Approve |
| `hoat-dong-tai-san-tra-cuu-detail` | — | qua twin detail tree · **không** enqueue từ list owner (chỉ row product detail) |

## Cấm enqueue

| Control | Why |
|---------|-----|
| Invent FAB + | không có trên page · GAP-MOB-ACT-07 |
| POST/PUT/DELETE road-assets | submit/API · owner khác · GAP-MOB-ACT-07 |
| `tai-san-thu-thap` / AI / adjust | khác URL-MAP · không cite từ page này |
| Auto-start sibling | GAP-MOB-ACT-06 |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** row + twin routes stamped enqueue.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T21:24:50.000Z |
| contentHash | sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0 |
| versionGate | ok |
| taskId | `task_6da9e80b` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
