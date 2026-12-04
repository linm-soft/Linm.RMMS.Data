# Action tree — tai-san-ket-cau (Kết cấu hạ tầng `/tai-san/ket-cau`)

| | |
|---|---|
| feature | `tai-san-ket-cau` |
| owner | **this pack** · `#sc-tai-san-ket-cau` · zones AK-03…AK-06 |
| parent | `tai-san` · tileKcht · alias `/asset/kcht` |
| web | `WebRmmsAssetKcht/AssetKchtPage.tsx` · `/tai-san/ket-cau` |
| kind | `hub` |
| taskId | `task_6a952e6b` |

## Tree

```
tai-san                              ← parent hub · cite
└── tai-san-ket-cau                  ← kind=hub · AK-* · owner · this turn · auth
    ├── (search / loading / guest)   ← chrome · **cấm** enqueue
    ├── (grid tiles AK-04/06)        ← same-slug display · **cấm** enqueue per type
    ├── tai-san-danh-sach            ← tap type · `?type={code}` · **done** (cite)
    └── trang-chu                    ← guest CTA · reuse
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `tai-san-ket-cau` | `tai-san` | KCHT type-grid | `/tai-san/ket-cau` · AK-* | hub | unique | peer cite `web-rmms-asset-kcht` | AssetKchtPage + endpoint | hub tileKcht / deep-link | **this turn** `task_6a952e6b` |
| `tai-san-danh-sach` | `tai-san-ket-cau` | List by type | `AK-06` · `?type=` | list | reuse | STATUS **done** | `paths.listByType` | tile tap | **không** (cite done) |
| `tai-san` | — | Back | `/tai-san` | hub | reuse | parent hub | paths.hub | navBack | **không** |
| `trang-chu` | — | Guest CTA | `/trang-chu` | hub | reuse | `trang-chu` | paths.home | guest login | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / navBack | shell chrome |
| search AK-03 | client filter · không route |
| loading / guestGate | chrome |
| tiles AK-04/06 display | same-slug · nav target = sibling slug đã có |
| empty / error / retry / toast | chrome · **cấm** alert |

## Enqueue sibling

| feature | status | note |
|---------|--------|------|
| `tai-san-danh-sach` | **done** (cite) | tap `?type=` · **không** re-enqueue |
| `tai-san` | **done** / parent | back · **không** enqueue |
| `trang-chu` | reuse | guest · **không** enqueue |

## Cấm enqueue từ hub `tai-san-ket-cau`

| Control / child | Why |
|-----------------|-----|
| invent per-type feature slug | 1 tile = query trên list peer · GAP-MOB-ACT-07 |
| `asset-kcht-dashboard` / hang-muc | desktop khác URL-MAP |
| `cuc-tai-san` | Activity khác pack |
| CRUD / export / invent kcht API | không có trên hub |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** peer list cite done · không stamp pending_confirm.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue search/loading/retry/submit.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T15:01:00.000Z |
| versionGate | ok |
| taskId | `task_6a952e6b` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
