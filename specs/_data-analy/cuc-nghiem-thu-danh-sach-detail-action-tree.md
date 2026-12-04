# Action tree — cuc-nghiem-thu-danh-sach-detail

| | |
|---|---|
| feature | `cuc-nghiem-thu-danh-sach-detail` |
| owner | **this pack** · Nghiệm thu sheet · `#sc-cuc-nghiem-thu-danh-sach-detail` · `data-testid=cuc-nghiem-thu-danh-sach-detail` · `PH-10` |
| parent | `cuc-nghiem-thu-danh-sach` (list row → detail) |
| web | `AcceptDetailPage.tsx` · route `/cuc/nghiem-thu/danh-sach/:id` |
| kind | `sheet` |
| taskId | `task_29587222` |
| generatedAt | `2026-11-19T04:29:53.000Z` |

## Tree

```
cuc-nghiem-thu-danh-sach
└── cuc-nghiem-thu-danh-sach-detail     ← row tap · owner · this turn
    ├── (auth gate / login next)       ← cùng slug chrome · **cấm** enqueue
    ├── (GET detail PH-10)             ← BFF · **cấm** enqueue
    ├── (fields RO / empty / retry)    ← controlHint · **cấm** enqueue
    ├── (back → list)                  ← pop parent · **cấm** enqueue
    └── hoat-dong-nghiem-thu-danh-sach-detail  ← twin route cùng page · share · enqueue pending_confirm
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-nghiem-thu-danh-sach-detail` | `cuc-nghiem-thu-danh-sach` | Row → detail | `/cuc/nghiem-thu/danh-sach/:id` · `PH-10` | sheet | unique | — | `acceptDetailPath` · URL-MAP | list row | **this turn** `task_29587222` |
| `cuc-nghiem-thu-danh-sach` | `cuc-nghiem-thu` | stay list | after back | list | reuse | `cuc-nghiem-thu-danh-sach` (URL-MAP) | — | nav back | **không** |
| `hoat-dong-nghiem-thu-danh-sach-detail` | `hoat-dong-nghiem-thu-danh-sach` | Twin detail | `/hoat-dong/nghiem-thu/danh-sach/:id` | sheet | twin | `cuc-nghiem-thu-danh-sach-detail` | `ACCEPT_TWIN` · same `AcceptDetailPage` | twin list row | **pending_confirm** |
| `dang-nhap` | shell | auth gate | no token → `ACCEPT_LOGIN` | auth | reuse | login | — | token miss | **không** enqueue |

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
| `hoat-dong-nghiem-thu-danh-sach-detail` | **pending_confirm** | twin sheet · share page · **cấm** start trước Approve |

## Cấm enqueue

| Control | Why |
|---------|-----|
| GET / retry / fields | cùng slug behavior · GAP-MOB-ACT-07 |
| invent Edit / Save / scores / media | web RO AcceptDetail · GAP-MOB-ACT-07 |
| invent list search trên detail | owner `cuc-nghiem-thu-danh-sach` |
| POST/PUT/DELETE nghiem-thu | field / other · GAP-MOB-ACT-07 |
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
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:29:53.000Z |
| contentHash | sha256:313fdcda35f111bd+c534c6d54c9cb47a |
| versionGate | ok |
| taskId | `task_29587222` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
