# Action tree — cuc-dbvn (Staff hub hoạt động)

| | |
|---|---|
| feature | `cuc-dbvn` |
| owner | **this pack** · Staff activity hub · `#sc-cuc-dbvn` · `LAY-HUB` |
| parent | `cuc` · doorWork · deep-link `/cuc/dbvn` |
| web | `CucHomePage.tsx` · route `/cuc/dbvn` |
| kind | `hub` |
| taskId | `task_cc8422d3` |

## Tree

```
cuc                              ← parent hub (đã ship analy)
└── cuc-dbvn                     ← kind=hub · LAY-HUB · owner · this turn · auth
    ├── cuc-ke-hoach             ← rowPlan · enqueue
    ├── cuc-tuan                 ← rowPatrol · enqueue
    ├── cuc-nghiem-thu           ← rowAccept · enqueue
    ├── cuc-thien-tai            ← rowStorm · enqueue
    ├── cuc-atgt                 ← rowSafety · enqueue
    └── cuc-bao-cao              ← rowReport · enqueue
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-dbvn` | `cuc` | Activity hub | `/cuc/dbvn` · `LAY-HUB` · `cuc-home` | hub | unique | — | hero + 6 rows + auth | doorWork | **this turn** `task_cc8422d3` |
| `cuc-ke-hoach` | `cuc-dbvn` | Row plan | HOME `plan` · `/cuc/ke-hoach` | hub | unique | — | cal + rootPlan/Sub | hub rows | **pending_confirm** |
| `cuc-tuan` | `cuc-dbvn` | Row patrol | HOME `patrol` · `/cuc/tuan` | hub | unique | — | tools + rootPatrol/Sub | hub rows | **pending_confirm** |
| `cuc-nghiem-thu` | `cuc-dbvn` | Row accept | HOME `accept` · `/cuc/nghiem-thu` | hub | unique | — | tasks + rootAccept/Sub | hub rows | **pending_confirm** |
| `cuc-thien-tai` | `cuc-dbvn` | Row storm | HOME `storm` · `/cuc/thien-tai` | hub | unique | — | cloud + rootStorm/Sub | hub rows | **pending_confirm** |
| `cuc-atgt` | `cuc-dbvn` | Row safety | HOME `safety` · `/cuc/atgt` | hub | unique | — | shield + rootSafety/Sub | hub rows | **pending_confirm** |
| `cuc-bao-cao` | `cuc-dbvn` | Row report | HOME `report` · `/cuc/bao-cao` | hub | unique | — | chart + rootReport/Sub | hub rows | **pending_confirm** |
| `dang-nhap` | — | Auth gate | `publicCucPaths.login` next= | sheet | reuse | `dang-nhap` | — | guest open hub | **không** (auth chrome · reuse) |
| `web-rmms-role-gate` | — | View chip | `/web-rmms-role-gate` | shell | reuse | `web-rmms-role-gate` | canPickRole | optional chip | **không** (chrome · reuse) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / shell stack header | chrome · LOOKUP rootLine1/2 |
| heroPhoto | decorative Image |
| row chevron | chrome |
| viewChip | optional chrome · role-gate reuse |
| Back → `cuc` | parent nav |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `cuc-ke-hoach` | pending_confirm | Plan hub URL-MAP · **cấm** start trong role này |
| `cuc-tuan` | pending_confirm | Patrol activity hub |
| `cuc-nghiem-thu` | pending_confirm | Accept hub |
| `cuc-thien-tai` | pending_confirm | Storm hub |
| `cuc-atgt` | pending_confirm | Safety hub |
| `cuc-bao-cao` | pending_confirm | Report hub |

## Cấm enqueue từ hub `cuc-dbvn`

| Control / child | Why |
|-----------------|-----|
| `cuc-tai-san` / `rootAsset` | **không** trên HOME[] CucHomePage |
| Child of child (ke-hoach/thong-tin, tuan-duong, …) | không có trên CucHome — thuộc child hub |
| Login / role-gate form submit | GAP-MOB-ACT-07 · auth/chrome reuse |
| Invent tile ngoài 6 rows web | không có trên CucHomePage |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** 6 rows → pending_confirm.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit trên owner.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T20:51:33.000Z |
| contentHash | sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54 |
