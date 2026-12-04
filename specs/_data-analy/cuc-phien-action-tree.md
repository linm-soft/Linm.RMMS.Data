# Action tree — cuc-phien

| | |
|---|---|
| feature | `cuc-phien` |
| owner | **this pack** · Tuần kiểm list · `#sc-cuc-phien` · `data-testid=cuc-inspect` |
| parent | `cuc-van-hanh` (ops hub tile inspect) |
| web | `CucInspectListPage.tsx` · route `/cuc/phien` |
| kind | `list` |
| taskId | `task_870db933` |

## Tree

```
cuc-van-hanh
└── cuc-phien                 ← tile «Tuần kiểm» · owner · this turn
    ├── (query zone/from/to)  ← entry contract · cùng slug · **cấm** enqueue
    ├── (GET sessions list)   ← controlHint / real-data · **cấm** enqueue
    ├── (empty / error/retry) ← cùng slug chrome · **cấm** enqueue
    └── (row display)         ← web **không** nav detail · **cấm** invent sibling
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-phien` | `cuc-van-hanh` | Tile inspect → list | `/cuc/phien?zone&from&to` · `cuc-inspect` | list | unique | — | `dashboardLinks.inspect` · CucOps card | hub `cuc-van-hanh` | **this turn** `task_870db933` |
| `cuc-van-hanh` | — | stay hub | after back | hub | reuse | `cuc-van-hanh` (URL-MAP) | — | nav back | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Query `zone`/`from`/`to` | entry params · không màn mới |
| List rows | display only · không route trên web |
| Empty / error / retry | cùng slug behavior |
| Back | pop parent `cuc-van-hanh` |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| — | **none** | Web owner **không** CTA mở màn mới · **cấm** enqueue `tuan-kiem-mo-dot` / findings / sổ từ slug này |

## Cấm enqueue

| Control | Why |
|---------|-----|
| Row tap | không nav trên web SSOT |
| Invent FAB + | không có trên page · GAP-MOB-ACT-07 |
| POST sessions | submit/API · owner khác · GAP-MOB-ACT-07 |
| `cuc-tuan-tuan-kiem` | khác URL-MAP route · không cite từ page này |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** không extra hub CTA/route trên page.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T15:41:55.000Z |
| contentHash | sha256:5867d2ecda8b24b67891a3ae6b51ee4400cf2fd9e90419ebedfbf5cfccc2694d |
