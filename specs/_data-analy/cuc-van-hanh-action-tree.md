# Action tree — cuc-van-hanh (Hub vận hành theo khu)

| | |
|---|---|
| feature | `cuc-van-hanh` |
| owner | **this pack** · ops hub · `#sc-cuc-van-hanh` · `cuc-ops` |
| parent | `cuc-khu` · OpsCriterion · `cucPaths.ops(zone)` |
| web | `CucOpsPage.tsx` · route `/cuc/:khuKey/van-hanh` |
| kind | `hub` |
| taskId | `task_e1c49667` |

## Tree

```
cuc-khu                              ← parent khu hub
└── cuc-van-hanh                     ← kind=hub · owner · this turn · auth · GET dashboard
    ├── giam-sat                     ← cardPatrol · enqueue
    ├── cuc-phien                    ← cardInspect · enqueue (đã có pipeline riêng)
    ├── van-de                       ← cardIncident · enqueue
    └── cong-viec                    ← work×4 status · enqueue (1 feature · query khác)
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-van-hanh` | `cuc-khu` | Ops hub KPI | `/cuc/:khuKey/van-hanh` · `cuc-ops` | hub | unique | — | filter + 7 cards + GET | OpsCriterion | **this turn** `task_e1c49667` |
| `giam-sat` | `cuc-van-hanh` | Tuần đường | `/giam-sat?group&from&to` | list | unique | — | dash.patrol | lead card | **pending_confirm** |
| `cuc-phien` | `cuc-van-hanh` | Tuần kiểm | `/cuc/phien?zone&from&to` | list | unique | — | dash.inspect | lead card | **pending_confirm** (peer may ship) |
| `van-de` | `cuc-van-hanh` | Sự cố | `/van-de?group&from&to` | list | unique | — | dash.incident | lead card | **pending_confirm** |
| `cong-viec` | `cuc-van-hanh` | Công việc ×4 | `/cong-viec?…&status\|overdue` | list | unique | — | dash.new/progress/done/overdue | work cards | **pending_confirm** |
| `cuc-ha-tang` | `cuc-khu` | Infra detail | peer | sheet | peer | — | — | **không** trên ops hub | **không** (peer) |
| `dang-nhap` | — | Auth | login next= | sheet | reuse | `dang-nhap` | — | guest | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / shell | chrome · GET name / LOOKUP |
| filterBtn / filterSheet / date / Today / Apply | filter kỳ · re-GET owner |
| glyph / skeleton / error / retry | chrome · load states |
| Back → `cuc-khu` | parent nav |
| secWork label | chrome section |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `giam-sat` | pending_confirm | Supervise list URL-MAP · **cấm** start trong role này |
| `cuc-phien` | pending_confirm | Inspect list · entry tile đã cite · **cấm** auto start từ analy này |
| `van-de` | pending_confirm | Incident list |
| `cong-viec` | pending_confirm | Work list · 4 query variants · 1 slug |

## Cấm enqueue từ hub `cuc-van-hanh`

| Control / child | Why |
|-----------------|-----|
| List body / form CRUD sibling | GAP-MOB-ACT-07 · owner = sibling |
| `cuc-ha-tang` / infra overview | entry từ `cuc-khu` · **không** trên CucOpsPage |
| Invent card ngoài 7 web | không có trên CucOpsPage |
| Export / toolbar submit | hub pack · none |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** 4 sibling features → pending_confirm.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit trên owner.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T09:12:49.000Z |
| contentHash | sha256:bf4b734533f9f24666afc4456fcc8b30b8590e292d23bf51baa68cff73813d3f |
| taskId | `task_e1c49667` |
| status | done |
