# Action tree — giam-sat-tai-san (Thông tin tài sản `/giam-sat/tai-san`)

| | |
|---|---|
| feature | `giam-sat-tai-san` |
| owner | **this pack** · `#sc-supervise-asset-dash` · zones GSTS-00…07 |
| parent | `giam-sat` / shell |
| web | `WebRmmsSupervise/SuperviseAssetDashPage.tsx` · `/giam-sat/tai-san` |
| kind | `hub` |
| taskId | `task_fece9d2c` |

## Tree

```
giam-sat / shell
└── giam-sat-tai-san                 ← kind=hub · GSTS-* · owner · this turn · auth
    ├── (guest / loading / error)   ← chrome · **cấm** enqueue
    ├── (total + type rows)         ← same-slug display Live · **cấm** enqueue
    ├── tai-san-danh-sach           ← typeRow · ?type= · pending_confirm / cite
    └── ban-do                      ← segMap · cite (map sibling)
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `giam-sat-tai-san` | `giam-sat` | Thông tin tài sản | `/giam-sat/tai-san` · GSTS-* | hub | unique | ≠ `tai-san` AssetHub | SuperviseAssetDashPage + gis summary | shell / deep-link | **this turn** `task_fece9d2c` |
| `tai-san-danh-sach` | `giam-sat-tai-san` | List theo loại | typeRow · `?type=` | list | unique | list pack | paths.assetList | type card | **pending_confirm** (cite STATUS nếu đã có) |
| `ban-do` | `giam-sat-tai-san` | Bản đồ | segMap · `/ban-do` | map | reuse | STATUS map | GIS_BASE | segment | **không** re-enqueue nếu done · else cite |
| `giam-sat` | — | Back | `/giam-sat` | list | reuse | supervise list | — | back | **không** |
| `dang-nhap` | — | Guest CTA | `/dang-nhap` | sheet | reuse | auth | — | guest | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| title / navBack | shell chrome |
| totalLabel / totalCount | display Live · không route |
| typeIcon / typeName / typeCount | display trên row · route = sibling |
| loading / empty / error / retry | chrome |
| segList (on) | this surface |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `tai-san-danh-sach` | **pending_confirm** / cite | row `?type=` · **cấm** auto start trong task data_analy |
| `ban-do` | cite STATUS | segment Bản đồ · **không** fork map UX |

## Cấm enqueue từ hub `giam-sat-tai-san`

| Control / child | Why |
|-----------------|-----|
| `tai-san` AssetHub | khác URL-MAP `/tai-san` · wallet/tiles |
| `cuc-tai-san` | Activity khác |
| invent dash API slug | BY-URL owner = `giam-sat-tai-san` · path gis |
| CRUD / FilterBar / export | GAP-MOB-ACT-07 · không trên hub |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** siblings stamped · map cite.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue total/loading/submit.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T18:54:00.000Z |
| versionGate | ok |
| taskId | `task_fece9d2c` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
