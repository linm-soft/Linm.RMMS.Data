# Action tree — hoat-dong-ke-hoach (Hub kế hoạch bảo trì)

| | |
|---|---|
| feature | `hoat-dong-ke-hoach` |
| owner | **this pack** · Plan hub · `#sc-hoat-dong-ke-hoach` · `LAY-PLAN` / `PH-HUB` |
| parent | `hoat-dong` · rowPlan · deep-link `/hoat-dong/ke-hoach` |
| web | `PlanHubPage.tsx` · route `/hoat-dong/ke-hoach` · twin `/cuc/ke-hoach` |
| kind | `hub` |
| changeScope | `new_page` |
| demo | N/A · Design dual proto pending |
| taskId | `task_95e21434` |
| generatedAt | `2026-11-20T06:33:40.000Z` |

## § Delta Current vs New

| Action | Current | New |
|--------|---------|-----|
| Open hub staff | parent `hoat-dong` rowPlan pending | → owner `/hoat-dong/ke-hoach` · this turn |
| planInfo nav | twin path helper | → `hoat-dong-ke-hoach-thong-tin` · pending_confirm |
| Twin Cục | `cuc-ke-hoach` analy done | share PlanHubPage · **cite only** · **không** overwrite |
| Kids | web placeholder | giữ · **không** enqueue |

## Tree

```
hoat-dong                         ← parent staff hub · rowPlan
└── hoat-dong-ke-hoach            ← kind=hub · PH-HUB · owner · this turn · auth
    ├── hoat-dong-ke-hoach-thong-tin   ← rowPlanInfo · list · pending_confirm
    │   └── hoat-dong-ke-hoach-thong-tin-detail  ← BY-URL sheet · cite / pending
    ├── [zone1..4 × kids]         ← placeholder · same-slug · KHÔNG enqueue
    └── cuc-ke-hoach              ← twin hub · share page · done · cite only
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `hoat-dong-ke-hoach` | `hoat-dong` | Plan hub | `/hoat-dong/ke-hoach` · `PH-HUB` | hub | unique | twin PlanHub | planInfo + 4 zones + kids | rowPlan | **this turn** `task_95e21434` |
| `hoat-dong-ke-hoach-thong-tin` | `hoat-dong-ke-hoach` | Row planInfo | `data-field=planInfo` · `/hoat-dong/ke-hoach/thong-tin` | list | unique | twin list path | info icon + LOOKUP planInfo | hub row | **pending_confirm** |
| `hoat-dong-ke-hoach-thong-tin-detail` | `hoat-dong-ke-hoach-thong-tin` | List row | `/:id` | sheet | unique | — | — | list | **pending_confirm** (qua list) |
| `cuc-ke-hoach` | `cuc-dbvn` | Twin hub | `/cuc/ke-hoach` · same PlanHubPage | hub | twin | share page | same controls | twin route | **cite only** · done |
| `dang-nhap` | — | Auth gate | login next= | sheet | reuse | `dang-nhap` | — | guest | **không** (chrome) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / cal icon | chrome · LOOKUP planTitle |
| zone1..4 accordion | local expand · không feature slug |
| kidRoutine/Periodic/Emergency ×4 | `data-placeholder=1` · pending · **không** BY-URL native |
| pendingCopy | chrome caption |
| chevron / focus scroll | chrome |
| Back → `hoat-dong` | parent nav |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-ke-hoach-thong-tin` | pending_confirm | row planInfo · BY-URL list · **cấm** start trong role này |
| `hoat-dong-ke-hoach-thong-tin-detail` | pending_confirm | qua list · **cấm** auto start |
| 12 kid placeholders | **không** enqueue | chưa có native BY-URL slug · giữ placeholder web |
| `cuc-ke-hoach` | **cite only** | twin done · **không** re-enqueue / overwrite |

## Cấm enqueue từ hub `hoat-dong-ke-hoach`

| Control / child | Why |
|-----------------|-----|
| invent zone/kid feature slugs | không trên BY-URL native · placeholder only |
| re-start / overwrite `cuc-ke-hoach*` | twin done · cite share |
| Login form submit | GAP-MOB-ACT-07 · auth chrome |
| work-orders CRUD / Excel | không trên PlanHub · sibling/out |

**GAP-MOB-ACT-01:** ok — 1 slug owner.  
**GAP-MOB-ACT-03:** sibling list/detail → pending_confirm · kids không enqueue.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit trên owner.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T06:33:40.000Z |
| contentHash | sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9 |
| status | confirmed |
| taskId | `task_95e21434` |
