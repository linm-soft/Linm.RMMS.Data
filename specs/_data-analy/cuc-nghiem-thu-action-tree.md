# Action tree — cuc-nghiem-thu (Hub nghiệm thu Cục)

| | |
|---|---|
| feature | `cuc-nghiem-thu` |
| owner | **this pack** · Accept hub · `#sc-cuc-nghiem-thu` · `LAY-NT` |
| parent | ActivityHome `id=accept` · deep-link `/cuc/nghiem-thu` · back chrome → `cuc-dbvn` |
| web | `AcceptHubPage.tsx` · route `/cuc/nghiem-thu` · twin `/hoat-dong/nghiem-thu` |
| kind | `hub` |
| taskId | `task_20123560` |

## Tree

```
cuc-dbvn / ActivityHome.accept / deep-link
└── cuc-nghiem-thu                         ← kind=hub · LAY-NT · owner · this turn · auth
    ├── cuc-nghiem-thu-danh-sach           ← tileAccept · **done** (cite)
    │   └── cuc-nghiem-thu-danh-sach-detail ← list row · **done** (cite · không CTA hub)
    ├── tilePay (placeholder)              ← no `to` · **không** enqueue
    └── hoat-dong-nghiem-thu               ← twin route cùng page · enqueue pending_confirm
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-nghiem-thu` | ActivityHome / deep-link | Accept hub | `/cuc/nghiem-thu` · `LAY-NT` · PH-HUB | hub | unique | — | AcceptHubPage RowList 2 tiles | rootAccept / deep-link | **this turn** `task_20123560` |
| `cuc-nghiem-thu-danh-sach` | `cuc-nghiem-thu` | Accept list | `id=accept` · `/cuc/nghiem-thu/danh-sach` | list | unique | analy **done** | `acceptListBase` · URL-MAP | hub tile | **không** (đã done · cite) |
| `cuc-nghiem-thu-danh-sach-detail` | `cuc-nghiem-thu-danh-sach` | Accept detail | list row | sheet | unique | analy **done** | URL-MAP GET by id | list row | **không** (đã done · cite) |
| `hoat-dong-nghiem-thu` | — | Twin hub | `/hoat-dong/nghiem-thu` | hub | twin | `cuc-nghiem-thu` | same `AcceptHubPage` | twin route | **pending_confirm** |
| `dang-nhap` | — | Auth gate | login `next=` | sheet | reuse | `dang-nhap` | — | guest open hub | **không** (auth chrome) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / shell stack header | chrome · LOOKUP title |
| tilePay placeholder + pending caption | same slug · **không** `to` · **cấm** invent PhPay feature từ hub |
| tile sub captions | LOOKUP · cùng slug |
| `?focus=acceptPay\|pay` | scroll chrome · cùng slug |
| Back → `cuc-dbvn` / `/hoat-dong` | parent nav chrome |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-nghiem-thu` | **pending_confirm** | twin hub share page · **cấm** auto start |
| `cuc-nghiem-thu-danh-sach` | **done** (cite) | tile live · analy đã ship — **không** re-enqueue |
| `cuc-nghiem-thu-danh-sach-detail` | **done** (cite) | list child · **không** CTA hub — **không** re-enqueue |

## Cấm enqueue từ hub `cuc-nghiem-thu`

| Control / child | Why |
|-----------------|-----|
| Invent PhPay / `/thanh-toan` list | web **no `to`** · paths deferred · **cấm** invent |
| Invent tile thứ 3 | **không** có trên web RowList |
| Detail sheet | thuộc list · không CTA trực tiếp trên hub |
| Field `/nghiem-thu` create/edit | khác URL-MAP · ≠ Accept hub |
| Login form submit | GAP-MOB-ACT-07 · auth reuse |
| typed CRUD / export | không có trên hub |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** twin stamped pending_confirm · children cite done.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue pay placeholder / invent tile.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:58:32.000Z |
| contentHash | sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589 |
| versionGate | ok |
| taskId | `task_20123560` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
