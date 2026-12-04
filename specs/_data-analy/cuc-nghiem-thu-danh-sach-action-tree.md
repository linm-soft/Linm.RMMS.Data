# Action tree — cuc-nghiem-thu-danh-sach

| | |
|---|---|
| feature | `cuc-nghiem-thu-danh-sach` |
| owner | **this pack** · Nghiệm thu list · `#sc-cuc-nghiem-thu-danh-sach` · `data-testid=cuc-nghiem-thu-danh-sach` |
| parent | `cuc-nghiem-thu` (hub row `acceptList`) |
| web | `AcceptListPage.tsx` · route `/cuc/nghiem-thu/danh-sach` |
| kind | `list` |
| taskId | `task_25e4ad79` |
| generatedAt | `2026-11-19T03:42:46.000Z` |

## Tree

```
cuc-nghiem-thu
└── cuc-nghiem-thu-danh-sach              ← hub «Nghiệm thu» · owner · this turn
    ├── (auth gate / login next)         ← cùng slug chrome · **cấm** enqueue
    ├── (search PH-02 / GET list)        ← controlHint / real-data · **cấm** enqueue
    ├── (pager / empty / retry)          ← cùng slug · **cấm** enqueue
    ├── cuc-nghiem-thu-danh-sach-detail  ← row tap → /:id · enqueue pending_confirm
    └── hoat-dong-nghiem-thu-danh-sach   ← twin route cùng page · share · enqueue pending_confirm
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-nghiem-thu-danh-sach` | `cuc-nghiem-thu` | Hub acceptList → list | `/cuc/nghiem-thu/danh-sach` · `cuc-nghiem-thu-danh-sach` | list | unique | — | `AcceptHubPage` · `ACCEPT_PRODUCT` | hub `cuc-nghiem-thu` | **this turn** `task_25e4ad79` |
| `cuc-nghiem-thu-danh-sach-detail` | `cuc-nghiem-thu-danh-sach` | Row → detail | `/cuc/nghiem-thu/danh-sach/:id` | sheet | unique | — | `acceptDetailPath` · URL-MAP | list row | **pending_confirm** |
| `hoat-dong-nghiem-thu-danh-sach` | `hoat-dong-nghiem-thu` | Twin list | `/hoat-dong/nghiem-thu/danh-sach` | list | twin | `cuc-nghiem-thu-danh-sach` | `ACCEPT_TWIN` · same `AcceptListPage` | twin hub | **pending_confirm** |
| `cuc-nghiem-thu` | — | stay hub | after back | hub | reuse | `cuc-nghiem-thu` (URL-MAP) | — | nav back | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Search draft/submit | filter cùng slug · không màn mới |
| List GET / pager | display · không route mới |
| Empty / error / retry | cùng slug behavior |
| Auth redirect | chrome · không feature mới |
| Back | pop parent hub |
| Status / Result chips | display RO |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `cuc-nghiem-thu-danh-sach-detail` | **pending_confirm** | row tap URL-MAP sheet · GET `{id}` |
| `hoat-dong-nghiem-thu-danh-sach` | **pending_confirm** | twin list · share page · **cấm** start trước Approve |
| `hoat-dong-nghiem-thu-danh-sach-detail` | — | qua twin detail · **không** enqueue từ list owner |

## Cấm enqueue

| Control | Why |
|---------|-----|
| Invent FAB Tạo | không có trên Cục AcceptList · GAP-MOB-ACT-07 |
| POST/PUT/DELETE nghiem-thu | submit/API · owner khác · GAP-MOB-ACT-07 |
| Field pack `nghiem-thu` / create | khác URL-MAP slug · không cite từ page này |
| Kind B filter / export | không trên web · GAP-MOB-ACT-07 |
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
| generatedAt | 2026-11-19T03:42:46.000Z |
| contentHash | sha256:5a79ecf10d966ec2+99c4a6d1f6023610+c534c6d54c9cb47a |
| versionGate | ok |
| taskId | `task_25e4ad79` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
