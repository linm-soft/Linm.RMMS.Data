# Action tree — cuc-thien-tai (Hub phòng chống thiên tai)

| | |
|---|---|
| feature | `cuc-thien-tai` |
| owner | **this pack** · Storm hub · `#sc-cuc-thien-tai` · `LAY-STORM` / `PH-HUB` |
| parent | `cuc-dbvn` · rowStorm · deep-link `/cuc/thien-tai` |
| web | `StormHubPage.tsx` · route `/cuc/thien-tai` · twin `/hoat-dong/thien-tai` |
| kind | `hub` |
| taskId | `task_a13db312` |

## Tree

```
cuc-dbvn                         ← parent staff hub
└── cuc-thien-tai                ← kind=hub · PH-HUB · owner · this turn · auth
    ├── [rowDoc]                 ← placeholder · same-slug · KHÔNG enqueue
    ├── [rowForecast]            ← placeholder · same-slug · KHÔNG enqueue
    ├── [rowWork]                ← placeholder · same-slug · KHÔNG enqueue
    ├── [rowResult]              ← placeholder · same-slug · KHÔNG enqueue
    └── hoat-dong-thien-tai      ← twin hub · pending_confirm · cấm auto start
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-thien-tai` | `cuc-dbvn` | Storm hub | `/cuc/thien-tai` · `PH-HUB` | hub | unique | — | hero + 4 placeholder | rowStorm | **this turn** `task_a13db312` |
| `hoat-dong-thien-tai` | — | Twin hub | `/hoat-dong/thien-tai` · same StormHubPage | hub | twin | share page | same controls | twin route | **pending_confirm** |
| `dang-nhap` | — | Auth gate | login next= | sheet | reuse | `dang-nhap` | — | guest | **không** (chrome) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / cloud icon | chrome · LOOKUP stormTitle |
| heroPhoto | decorative Image |
| rowDoc / Forecast / Work / Result | `data-placeholder=1` · pending · **không** BY-URL list |
| pendingCopy | chrome caption |
| chevron / focus scroll | chrome |
| alias `/web-rmms-ph-storm-*` | redirect chrome · **không** feature enqueue |
| Back → `cuc-dbvn` | parent nav |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-thien-tai` | pending_confirm | Twin hub · share StormHubPage · **cấm** start trong role này |
| 4 placeholder rows | **không** enqueue | chưa có BY-URL list slug · giữ placeholder web |
| listDeferred paths | **không** enqueue | paths.ts «do not mount» · **cấm invent** |

## Cấm enqueue từ hub `cuc-thien-tai`

| Control / child | Why |
|-----------------|-----|
| invent van-ban / du-bao / ung-pho / ket-qua | listDeferred · không BY-URL enqueue row |
| `rpt-thien-tai` | leaf báo cáo khác · không trên StormHub |
| Login form submit | GAP-MOB-ACT-07 · auth chrome |
| typed CRUD / Excel | không trên StormHub · hub-only |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** twin → pending_confirm · placeholders không enqueue.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit trên owner.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:36:07.000Z |
| contentHash | sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba |
| versionGate | ok |
| status | done |
| taskId | `task_a13db312` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
