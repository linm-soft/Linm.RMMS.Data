# Action tree — cuc-atgt (Hub an toàn giao thông)

| | |
|---|---|
| feature | `cuc-atgt` |
| owner | **this pack** · Safety hub · `#sc-cuc-atgt` · `LAY-ATGT` / `PH-HUB` |
| parent | `cuc-dbvn` · rowSafety · deep-link `/cuc/atgt` |
| web | `SafetyHubPage.tsx` · route `/cuc/atgt` · twin `/hoat-dong/atgt` |
| kind | `hub` |
| taskId | `task_5181928d` |

## Tree

```
cuc-dbvn                         ← parent staff hub
└── cuc-atgt                     ← kind=hub · PH-HUB · owner · this turn · auth
    ├── [rowReport]              ← placeholder · same-slug · KHÔNG enqueue
    ├── [rowResult]              ← placeholder · same-slug · KHÔNG enqueue
    └── hoat-dong-atgt           ← twin hub · pending_confirm · cấm auto start
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-atgt` | `cuc-dbvn` | Safety hub | `/cuc/atgt` · `PH-HUB` | hub | unique | — | hero + 2 placeholder | rowSafety | **this turn** `task_5181928d` |
| `hoat-dong-atgt` | — | Twin hub | `/hoat-dong/atgt` · same SafetyHubPage | hub | twin | share page | same controls | twin route | **pending_confirm** |
| `dang-nhap` | — | Auth gate | login next= | sheet | reuse | `dang-nhap` | — | guest | **không** (chrome) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / shield icon | chrome · LOOKUP safetyTitle |
| heroPhoto | decorative Image |
| rowReport / rowResult | `data-placeholder=1` · pending · **không** BY-URL list |
| pendingCopy | chrome caption |
| chevron / focus scroll | chrome |
| alias `/web-rmms-ph-safety-*` | redirect chrome · **không** feature enqueue |
| Back → `cuc-dbvn` | parent nav |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-atgt` | pending_confirm | Twin hub · share SafetyHubPage · **cấm** start trong role này |
| 2 placeholder rows | **không** enqueue | chưa có BY-URL list slug · giữ placeholder web |
| listDeferred `/cuc/atgt/ket-qua` | **không** enqueue | paths.ts «do not mount» · **cấm invent** |

## Cấm enqueue từ hub `cuc-atgt`

| Control / child | Why |
|-----------------|-----|
| invent bao-cao / ket-qua list | listDeferred / không BY-URL enqueue row |
| `cuc-tai-san` tile ATGT | asset hub khác · không trên SafetyHub |
| Login form submit | GAP-MOB-ACT-07 · auth chrome |
| typed CRUD / Excel | không trên SafetyHub · hub-only |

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
| generatedAt | 2026-11-19T06:44:31.000Z |
| contentHash | sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1 |
| versionGate | ok |
| status | done |
| taskId | `task_5181928d` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
