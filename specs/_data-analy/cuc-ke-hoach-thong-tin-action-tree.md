# Action tree — cuc-ke-hoach-thong-tin

| | |
|---|---|
| feature | `cuc-ke-hoach-thong-tin` |
| owner | **this pack** · Thông tin chung list · `#sc-cuc-ke-hoach-thong-tin` · `data-testid=cuc-ke-hoach-thong-tin` |
| parent | `cuc-ke-hoach` (hub row `data-field=planInfo`) |
| web | `PlanInfoListPage.tsx` · route `/cuc/ke-hoach/thong-tin` |
| kind | `list` |
| taskId | `task_2cfef6f3` |

## Tree

```
cuc-ke-hoach
└── cuc-ke-hoach-thong-tin          ← hub «Thông tin chung» · owner · this turn
    ├── (auth gate / login next)   ← cùng slug chrome · **cấm** enqueue
    ├── (search PH-02 / GET list)  ← controlHint / real-data · **cấm** enqueue
    ├── (pager / empty / retry)    ← cùng slug · **cấm** enqueue
    ├── cuc-ke-hoach-thong-tin-detail  ← row tap → /:id · enqueue pending_confirm
    └── hoat-dong-ke-hoach-thong-tin   ← twin route cùng page · share · enqueue pending_confirm
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-ke-hoach-thong-tin` | `cuc-ke-hoach` | Hub planInfo → list | `/cuc/ke-hoach/thong-tin` · `cuc-ke-hoach-thong-tin` | list | unique | — | `PlanHubPage` `data-field=planInfo` · `PLAN_INFO_PRODUCT` | hub `cuc-ke-hoach` | **this turn** `task_2cfef6f3` |
| `cuc-ke-hoach-thong-tin-detail` | `cuc-ke-hoach-thong-tin` | Row → detail | `/cuc/ke-hoach/thong-tin/:id` | sheet | unique | — | `planInfoDetailPath` · URL-MAP | list row | **pending_confirm** |
| `hoat-dong-ke-hoach-thong-tin` | `hoat-dong-ke-hoach` | Twin list | `/hoat-dong/ke-hoach/thong-tin` | list | twin | `cuc-ke-hoach-thong-tin` | `PLAN_INFO_TWIN` · same `PlanInfoListPage` | twin hub | **pending_confirm** |
| `cuc-ke-hoach` | — | stay hub | after back | hub | reuse | `cuc-ke-hoach` (URL-MAP) | — | nav back | **không** |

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
| `cuc-ke-hoach-thong-tin-detail` | **pending_confirm** | row tap URL-MAP sheet · GET `{id}` |
| `hoat-dong-ke-hoach-thong-tin` | **pending_confirm** | twin list · share page · **cấm** start trước Approve |
| `hoat-dong-ke-hoach-thong-tin-detail` | — | qua twin detail tree · **không** enqueue từ list owner (chỉ row product detail) |

## Cấm enqueue

| Control | Why |
|---------|-----|
| Invent FAB + | không có trên page · GAP-MOB-ACT-07 |
| POST/PUT work-orders | submit/API · owner khác · GAP-MOB-ACT-07 |
| `cong-viec*` | khác URL-MAP · không cite từ page này |
| Auto-start sibling | GAP-MOB-ACT-06 |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** row + twin routes stamped enqueue.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T18:50:00.000Z |
| contentHash | sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd |
