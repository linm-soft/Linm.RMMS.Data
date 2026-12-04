# Action tree — giam-sat-tk-gs-td (list `/giam-sat/tk-gs-td`)

| | |
|---|---|
| feature | `giam-sat-tk-gs-td` |
| owner | **this pack** · `/giam-sat/tk-gs-td` · zones SUP-JRN-* · `patrolType=Tuần đường` · pageSize 500 |
| parent | home tile / field / cuc / roleEntry |
| web | `WebRmmsSupervise/SuperviseRoadJournalPage.tsx` · `/giam-sat/tk-gs-td` |
| kind | `list` |
| taskId | `task_d04d1100` |

## Tree

```
home / field / cuc
└── giam-sat-tk-gs-td                 ← kind=list · SUP-JRN-* · owner · this turn · auth · type=Tuần đường · journal
    ├── (guest / loading / error)     ← chrome · **cấm** enqueue
    ├── (filter sheet / chips)        ← same-slug · scope supervise-road · **cấm** enqueue
    ├── (view chat/card · group)      ← same-slug UI · **cấm** enqueue
    ├── (summary + group drill)       ← same-slug query · **cấm** enqueue
    ├── (rows + cap + review CTA)     ← same-slug Live · **cấm** enqueue
    ├── (sign sheet)                  ← same-slug write receiver-sign · **cấm** enqueue
    ├── giam-sat-tk-gs-td-detail      ← row tap · pending_confirm
    ├── giam-sat-tuan-duong           ← peer list+map · cite (≠ journal)
    ├── giam-sat                      ← peer root · cite
    ├── giam-sat-tuan-kiem            ← peer inspect · cite
    └── nhat-ky                       ← peer journal-lines · cite (≠ this)
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `giam-sat-tk-gs-td` | home/field | Journal giám sát tuần đường | `/giam-sat/tk-gs-td` · SUP-JRN-* | list | unique | ≠ road list+map · ≠ inspect · ≠ nhat-ky | SuperviseRoadJournalPage + check-ins+type+500 | home tile | **this turn** `task_d04d1100` |
| `giam-sat-tk-gs-td-detail` | `giam-sat-tk-gs-td` | Chi tiết journal line | row · `/giam-sat/tk-gs-td/:lineId` | sheet | unique | detail pack | SuperviseRoadDetailPage | row | **pending_confirm** |
| `giam-sat-tuan-duong` | home | Tuần đường list+map | tile | list | unique | peer | SuperviseRoadPage | home | cite |
| `giam-sat` | home | Giám sát root | tile | list | unique | STATUS | SuperviseListPage | home | cite |
| `giam-sat-tuan-kiem` | home | Tuần kiểm list | tile | list | unique | peer | SuperviseInspectPage | home | cite |
| `nhat-ky` | session | Nhật ký lines | tile | list | unique | journal-lines | JournalListPage | session | cite |
| `dang-nhap` | — | Guest CTA | login | sheet | reuse | auth | — | guest | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| title / navBack / navFilter | shell chrome |
| filter from/to / Apply/Today | same-slug query · scope `supervise-road` |
| chip row | display |
| view chat/card · group person | same-slug UI state |
| summary cells / group names | query `group` · không route mới |
| row fields / review CTA / cap | display Live |
| sign sheet fields / save / clear | same-slug write · không feature mới |
| loading / empty / error / retry | chrome |
| patrolType lock · pageSize 500 | query constant |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `giam-sat-tk-gs-td-detail` | **pending_confirm** | `/giam-sat/tk-gs-td/:lineId` · **cấm** auto start trong task data_analy |
| peer road / root / inspect / nhat-ky | cite | **không** fork vào slug owner |

## Cấm enqueue từ journal `giam-sat-tk-gs-td`

| Control / child | Why |
|-----------------|-----|
| `giam-sat-ban-do` / map seg | journal **không** map · road list owns map |
| `giam-sat-detail` (`/giam-sat/:id`) | **≠** journal detail path |
| invent check-in write | POST check-in = ca / tuần đường owner |
| `nhat-ky` journal-lines | khác SSOT entity |
| typed CRUD / export | pack list · web không |
| overwrite `giam-sat-tuan-duong` | peer unique pack |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** siblings stamped · detail pending_confirm.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue filter/summary/sign/loading.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T08:40:17.000Z |
| versionGate | ok |
| taskId | `task_d04d1100` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
