# Action tree — cuc-ke-hoach (Hub kế hoạch bảo trì)

| | |
|---|---|
| feature | `cuc-ke-hoach` |
| owner | **this pack** · Plan hub · `#sc-cuc-ke-hoach` · `LAY-PLAN` / `PH-HUB` |
| parent | `cuc-dbvn` · rowPlan · deep-link `/cuc/ke-hoach` |
| web | `PlanHubPage.tsx` · route `/cuc/ke-hoach` · twin `/hoat-dong/ke-hoach` |
| kind | `hub` |
| taskId | `task_1753d479` |

## Tree

```
cuc-dbvn                         ← parent staff hub
└── cuc-ke-hoach                 ← kind=hub · PH-HUB · owner · this turn · auth
    ├── cuc-ke-hoach-thong-tin   ← rowPlanInfo · list (đã enqueue / done)
    │   └── cuc-ke-hoach-thong-tin-detail  ← row → detail (đã có)
    ├── [zone1..4 × kids]        ← placeholder · same-slug · KHÔNG enqueue
    └── hoat-dong-ke-hoach       ← twin hub · pending_confirm · cấm auto start
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-ke-hoach` | `cuc-dbvn` | Plan hub | `/cuc/ke-hoach` · `PH-HUB` | hub | unique | — | planInfo + 4 zones + kids | rowPlan | **this turn** `task_1753d479` |
| `cuc-ke-hoach-thong-tin` | `cuc-ke-hoach` | Row planInfo | `data-field=planInfo` · `/cuc/ke-hoach/thong-tin` | list | unique | — | info icon + LOOKUP planInfo | hub row | **đã có** (done) · **không** re-start |
| `cuc-ke-hoach-thong-tin-detail` | `cuc-ke-hoach-thong-tin` | List row | `/:id` | sheet | unique | — | — | list | **đã có** · cite only |
| `hoat-dong-ke-hoach` | — | Twin hub | `/hoat-dong/ke-hoach` · same PlanHubPage | hub | twin | share page | same controls | twin route | **pending_confirm** |
| `dang-nhap` | — | Auth gate | login next= | sheet | reuse | `dang-nhap` | — | guest | **không** (chrome) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / cal icon | chrome · LOOKUP planTitle |
| zone1..4 accordion | local expand · không feature slug |
| kidRoutine/Periodic/Emergency ×4 | `data-placeholder=1` · pending · **không** BY-URL |
| pendingCopy | chrome caption |
| chevron / focus scroll | chrome |
| Back → `cuc-dbvn` | parent nav |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-ke-hoach` | pending_confirm | Twin hub · share PlanHubPage · **cấm** start trong role này |
| 12 kid placeholders | **không** enqueue | chưa có BY-URL slug · giữ placeholder web |

## Cấm enqueue từ hub `cuc-ke-hoach`

| Control / child | Why |
|-----------------|-----|
| invent zone/kid feature slugs | không trên BY-URL · placeholder only |
| re-start `cuc-ke-hoach-thong-tin*` | đã done · cite only |
| Login form submit | GAP-MOB-ACT-07 · auth chrome |
| work-orders CRUD / Excel | không trên PlanHub · sibling/out |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** twin → pending_confirm · kids không enqueue.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit trên owner.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T23:05:00.000Z |
| contentHash | sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0 |
| status | done |
| taskId | `task_1753d479` |
