# Action tree — cuc-tai-san (Hub tài sản Cục)

| | |
|---|---|
| feature | `cuc-tai-san` |
| owner | **this pack** · Asset hub · `#sc-cuc-tai-san` · `LAY-ASSET` |
| parent | `cuc-thong-tin` rowWorks · deep-link `/cuc/tai-san` · back chrome → `cuc-dbvn` |
| web | `AssetHubPage.tsx` · route `/cuc/tai-san` · twin `/hoat-dong/tai-san` |
| kind | `hub` |
| taskId | `task_8128b914` |

## Tree

```
cuc-thong-tin / deep-link
└── cuc-tai-san                      ← kind=hub · LAY-ASSET · owner · this turn · auth
    ├── (6 placeholder tiles)        ← same-slug display · **cấm** enqueue
    ├── (focus scroll)               ← chrome · **cấm** enqueue
    ├── cuc-tai-san-tra-cuu          ← btnSearch assetSearch · **done** (cite)
    └── hoat-dong-tai-san            ← twin route cùng page · enqueue pending_confirm
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-tai-san` | `cuc-thong-tin` / deep-link | Asset hub | `/cuc/tai-san` · `LAY-ASSET` · PH-HUB | hub | unique | — | AssetHubPage tiles + assetSearch | rowWorks / deep-link | **this turn** `task_8128b914` |
| `cuc-tai-san-tra-cuu` | `cuc-tai-san` | Search CTA | `data-field=assetSearch` · `/cuc/tai-san/tra-cuu` | list | unique | analy **done** | `assetSearchListBase` · URL-MAP | hub CTA | **không** (đã done · cite) |
| `hoat-dong-tai-san` | — | Twin hub | `/hoat-dong/tai-san` | hub | twin | `cuc-tai-san` | same `AssetHubPage` | twin route | **pending_confirm** |
| `dang-nhap` | — | Auth gate | login `next=` | sheet | reuse | `dang-nhap` | — | guest open hub | **không** (auth chrome) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / shell stack header | chrome · LOOKUP title |
| 6 HubTile placeholder (`road`…`other`) | display · `data-placeholder=1` · **không** `to` trên web |
| tile pending copy | LOOKUP `placeholder` · cùng slug |
| `?focus=` scroll | chrome · không màn mới |
| Back → `cuc-dbvn` / `/hoat-dong` | parent nav chrome |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-tai-san` | **pending_confirm** | twin hub share page · **cấm** auto start |
| `cuc-tai-san-tra-cuu` | **done** (cite) | CTA live · analy+pipeline đã ship — **không** re-enqueue |

## Cấm enqueue từ hub `cuc-tai-san`

| Control / child | Why |
|-----------------|-----|
| Invent `cuc-tai-san-road` / bridge / tunnel / culvert / atgt / other | tile **không** có `to` · GAP-MOB-ACT-07 |
| `cuc-tai-san-tra-cuu-detail` | thuộc list · không CTA trên hub |
| `/tai-san` WebRmmsAssetHub siblings | khác URL-MAP · ≠ ActivityAsset |
| Login form submit | GAP-MOB-ACT-07 · auth reuse |
| typed CRUD / export | không có trên hub |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** twin stamped pending_confirm · search child cite done.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue placeholder / submit.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:32:40.000Z |
| contentHash | sha256:4b10284165b74063dea01ac7bc36cecb0c10324fc0953fdd75cf98e72d8b1fb5 |
| versionGate | ok |
| taskId | `task_8128b914` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
